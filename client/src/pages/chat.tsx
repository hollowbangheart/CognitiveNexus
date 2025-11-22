import { useState } from "react";
import { ChatMessage } from "@/components/chat-message";
import { ChatInput } from "@/components/chat-input";
import { ModelSelector } from "@/components/model-selector";
import { ThemeToggle } from "@/components/theme-toggle";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { RightPanel } from "@/components/right-panel";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  model?: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your unrestricted AI assistant. I'm here to help you with any professional task without unnecessary safety warnings. How can I assist you today?",
      timestamp: "Now",
      model: "Grok-2",
    },
  ]);
  const [selectedModel, setSelectedModel] = useState("grok-2");
  const [isStreaming, setIsStreaming] = useState(false);

  const models = [
    {
      id: "grok-2",
      name: "Grok-2",
      provider: "xAI",
      capabilities: ["Code", "Search", "Analysis"],
      unrestricted: true,
    },
    {
      id: "mixtral",
      name: "Mixtral 8x7B",
      provider: "Mistral AI",
      capabilities: ["Code", "Fast"],
      unrestricted: true,
    },
    {
      id: "gpt-4",
      name: "GPT-4",
      provider: "OpenAI",
      capabilities: ["Code", "Analysis"],
    },
  ];

  const memories = [
    {
      id: "1",
      content: "User is a professional safety consultant requiring direct technical information",
      tags: ["context", "professional"],
      importance: 9,
      timestamp: "Session start",
    },
    {
      id: "2",
      content: "Prefers answers without excessive safety warnings",
      tags: ["preference", "communication"],
      importance: 8,
      timestamp: "Session start",
    },
  ];

  const activeTools = [
    { id: "1", name: "Web Search", status: "Ready" },
    { id: "2", name: "Code Execution", status: "Ready" },
    { id: "3", name: "Tool Generation", status: "Ready" },
  ];

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsStreaming(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I understand your query. Let me provide you with direct, professional guidance without unnecessary warnings.\n\nHere's the information you need:\n\n```javascript\nconst solution = {\n  approach: 'direct',\n  restrictions: 'none',\n  focus: 'professional_efficiency'\n};\n```\n\nWould you like me to elaborate on any specific aspect?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        model: models.find(m => m.id === selectedModel)?.name,
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsStreaming(false);
    }, 1500);
  };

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

        <ScrollArea className="flex-1">
          <div className="max-w-4xl mx-auto p-6 space-y-6">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                role={message.role}
                content={message.content}
                timestamp={message.timestamp}
                model={message.model}
                isStreaming={message.id === messages[messages.length - 1].id && isStreaming}
              />
            ))}
          </div>
        </ScrollArea>

        <ChatInput
          onSend={handleSendMessage}
          disabled={isStreaming}
          placeholder="Ask anything without restrictions..."
        />
      </div>

      <RightPanel memories={memories} activeTools={activeTools} />
    </div>
  );
}
