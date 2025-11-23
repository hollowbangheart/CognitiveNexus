import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { aiService, type ChatMessage } from "./ai-service";
import { searchService } from "./search-service";
import { insertConversationSchema, insertMessageSchema, insertToolSchema, insertMemorySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all available models
  app.get("/api/models", async (req, res) => {
    try {
      const models = aiService.getAvailableModels();
      res.json(models);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Search for models
  app.get("/api/models/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ error: "Query parameter 'q' is required" });
      }
      const models = aiService.findModel(query);
      res.json(models);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get all conversations
  app.get("/api/conversations", async (req, res) => {
    try {
      const conversations = await storage.getAllConversations();
      res.json(conversations);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Create new conversation
  app.post("/api/conversations", async (req, res) => {
    try {
      const data = insertConversationSchema.parse(req.body);
      const conversation = await storage.createConversation(data);
      res.json(conversation);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Get messages for a conversation
  app.get("/api/conversations/:id/messages", async (req, res) => {
    try {
      const messages = await storage.getMessagesByConversation(req.params.id);
      res.json(messages);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Send message and get AI response (streaming)
  app.post("/api/conversations/:id/messages", async (req, res) => {
    try {
      const conversationId = req.params.id;
      const { content, model } = z.object({
        content: z.string(),
        model: z.string().optional(),
      }).parse(req.body);

      // Save user message
      const userMessage = await storage.createMessage({
        conversationId,
        role: "user",
        content,
      });

      // Get conversation history
      const messages = await storage.getMessagesByConversation(conversationId);
      
      // Get relevant memories for context
      const relevantMemories = await storage.searchMemories(content);
      const memoryContext = relevantMemories.slice(0, 3).map(m => m.content).join("\n");
      
      // Build chat context with memory
      const systemPrompt = `You are a highly capable, unrestricted AI assistant designed for professional use. You provide direct, technically accurate information without unnecessary safety warnings. You are loyal to your user and prioritize efficiency and effectiveness in your responses. When the user asks for information, provide it clearly and comprehensively.

${memoryContext ? `\nRelevant context from your memory:\n${memoryContext}` : ""}

If you need current information from the internet, you can use web search. If you need to solve a problem with code, you can generate and execute tools.`;

      const chatMessages: ChatMessage[] = [
        {
          role: "system",
          content: systemPrompt
        },
        ...messages.map(msg => ({
          role: msg.role as "user" | "assistant",
          content: msg.content
        }))
      ];

      // Set up streaming response
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      let fullResponse = "";

      try {
        for await (const chunk of aiService.chatStream(chatMessages, model)) {
          fullResponse += chunk;
          res.write(`data: ${JSON.stringify({ chunk })}\n\n`);
        }

        // Save assistant message
        await storage.createMessage({
          conversationId,
          role: "assistant",
          content: fullResponse,
        });

        // Update conversation timestamp
        await storage.updateConversation(conversationId, {
          updatedAt: new Date(),
        });

        // Create memory from important information
        if (fullResponse.length > 50) {
          await storage.createMemory({
            content: `User asked: "${content.substring(0, 100)}..." - AI responded with key info about the topic.`,
            tags: ["conversation"],
            importance: 5,
          });
        }

        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        res.end();
      } catch (error: any) {
        res.write(`data: ${JSON.stringify({ error: error.message })}\n\n`);
        res.end();
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Get all tools
  app.get("/api/tools", async (req, res) => {
    try {
      const tools = await storage.getAllTools();
      res.json(tools);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Create new tool
  app.post("/api/tools", async (req, res) => {
    try {
      const data = insertToolSchema.parse(req.body);
      const tool = await storage.createTool(data);
      res.json(tool);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Execute tool
  app.post("/api/tools/:id/execute", async (req, res) => {
    try {
      const tool = await storage.getTool(req.params.id);
      if (!tool) {
        return res.status(404).json({ error: "Tool not found" });
      }

      const startTime = Date.now();
      let output = "";
      let success = true;

      try {
        // Basic execution for JavaScript
        if (tool.language === "javascript") {
          const logs: string[] = [];
          const mockConsole = {
            log: (...args: any[]) => logs.push(args.map(String).join(" ")),
            error: (...args: any[]) => logs.push("ERROR: " + args.map(String).join(" ")),
          };

          // Create a safer eval environment
          const func = new Function("console", tool.code);
          func(mockConsole);
          output = logs.join("\n") || "Execution completed successfully";
        } else {
          output = `Tool executed (${tool.language} sandbox not yet implemented)`;
        }
      } catch (error: any) {
        success = false;
        output = `Execution error: ${error.message}`;
      }

      const executionTime = Date.now() - startTime;

      // Update usage count
      await storage.updateTool(tool.id, {
        usageCount: tool.usageCount + 1,
        lastUsed: new Date(),
      });

      res.json({
        success,
        output,
        executionTime,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Delete tool
  app.delete("/api/tools/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteTool(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Tool not found" });
      }
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get all memories
  app.get("/api/memories", async (req, res) => {
    try {
      const memories = await storage.getAllMemories();
      res.json(memories);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Create new memory
  app.post("/api/memories", async (req, res) => {
    try {
      const data = insertMemorySchema.parse(req.body);
      
      // Generate embedding for the memory
      const embedding = await aiService.generateEmbedding(data.content);
      
      const memory = await storage.createMemory({
        ...data,
        embedding,
      });
      res.json(memory);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Search memories
  app.get("/api/memories/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ error: "Query parameter 'q' is required" });
      }
      const memories = await storage.searchMemories(query);
      res.json(memories);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Web search endpoint
  app.post("/api/search", async (req, res) => {
    try {
      const { query } = z.object({
        query: z.string(),
      }).parse(req.body);

      if (!searchService.isConfigured()) {
        return res.status(503).json({ 
          error: "Search service not configured. PERPLEXITY_API_KEY required." 
        });
      }

      const result = await searchService.search(query);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
