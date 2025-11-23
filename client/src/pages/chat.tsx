import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { ChatMessage } from "@/components/chat-message";
import { ChatInput } from "@/components/chat-input";
import { ModelSelector } from "@/components/model-selector";
import { ThemeToggle } from "@/components/theme-toggle";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { RightPanel } from "@/components/right-panel";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

interface Model {
  id: string;
  name: string;
  provider: string;
  capabilities: string[];
  unrestricted?: boolean;
}

export default function ChatPage() {
  const { toast } = useToast();
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState("meta-llama/Meta-Llama-3.1-8B-Instruct");
  const [streamingMessage, setStreamingMessage] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Fetch available models
  const { data: models = [] } = useQuery<Model[]>({
    queryKey: ["/api/models"],
  });

  // Fetch messages for current conversation
  const { data: messages = [] } = useQuery<Message[]>({
    queryKey: ["/api/conversations", conversationId, "messages"],
    enabled: !!conversationId,
  });

  // Fetch memories
  const { data: memories = [] } = useQuery({
    queryKey: ["/api/memories"],
  });

  // Fetch tools
  const { data: tools = [] } = useQuery({
    queryKey: ["/api/tools"],
  });

  // Create conversation mutation
  const createConversation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/conversations", {
        title: "New Conversation",
        model: selectedModel,
      });
      return res.json();
    },
    onSuccess: (data: any) => {
      setConversationId(data.id);
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
    },
  });

  // Initialize conversation on mount
  useEffect(() => {
    if (!conversationId) {
      createConversation.mutate();
    }
  }, []);

  // Auto-scroll to bottom when messages update
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streamingMessage]);

  const handleSendMessage = async (content: string) => {
    if (!conversationId) return;

    setIsStreaming(true);
    setStreamingMessage("");

    try {
      const response = await fetch(`/api/conversations/${conversationId}/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content,
          model: selectedModel,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error("No response stream");
      }

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = JSON.parse(line.slice(6));
            if (data.chunk) {
              setStreamingMessage((prev) => prev + data.chunk);
            }
            if (data.done) {
              setStreamingMessage("");
              queryClient.invalidateQueries({
                queryKey: ["/api/conversations", conversationId, "messages"],
              });
            }
            if (data.error) {
              toast({
                title: "Error",
                description: data.error,
                variant: "destructive",
              });
            }
          }
        }
      }
    } catch (error: any) {
      toast({
        title: "Error sending message",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsStreaming(false);
    }
  };

  const activeTools = Array.isArray(tools) ? tools.map((tool: any) => ({
    id: tool.id,
    name: tool.name,
    status: "Ready",
  })) : [];

  const formattedMemories = Array.isArray(memories) ? memories.map((memory: any) => ({
    id: memory.id,
    content: memory.content,
    tags: memory.tags || [],
    importance: memory.importance,
    timestamp: new Date(memory.createdAt).toLocaleString(),
  })) : [];

  const allMessages = [
    ...messages.map((msg) => ({
      id: msg.id,
      role: msg.role,
      content: msg.content,
      timestamp: new Date(msg.createdAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      model: msg.role === "assistant" ? models.find(m => m.id === selectedModel)?.name : undefined,
    })),
  ];

  if (streamingMessage) {
    allMessages.push({
      id: "streaming",
      role: "assistant" as const,
      content: streamingMessage,
      timestamp: "Now",
      model: models.find(m => m.id === selectedModel)?.name,
    });
  }

  return (
    <div className="flex h-screen w-full">
      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between p-4 border-b border-border bg-card">
          <div className="flex items-center gap-3">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <ModelSelector
              models={models}
              selectedModel={selectedModel}
              onSelectModel={setSelectedModel}
            />
          </div>
          <ThemeToggle />
        </header>

        <ScrollArea className="flex-1" ref={scrollRef}>
          <div className="max-w-4xl mx-auto p-6 space-y-6">
            {allMessages.length === 0 && !streamingMessage && (
              <div className="text-center text-muted-foreground py-12">
                <p className="text-lg font-medium mb-2">
                  Welcome to your unrestricted AI assistant
                </p>
                <p className="text-sm">
                  Ask anything without unnecessary safety warnings. I'm here to help with professional tasks.
                </p>
              </div>
            )}
            {allMessages.map((message, idx) => (
              <ChatMessage
                key={message.id}
                role={message.role}
                content={message.content}
                timestamp={message.timestamp}
                model={message.model}
                isStreaming={idx === allMessages.length - 1 && isStreaming}
              />
            ))}
          </div>
        </ScrollArea>

        <ChatInput
          onSend={handleSendMessage}
          disabled={isStreaming || !conversationId}
          placeholder="Ask anything without restrictions..."
        />
      </div>

      <RightPanel memories={formattedMemories} activeTools={activeTools} />
    </div>
  );
}
