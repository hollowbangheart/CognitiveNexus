import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
  model?: string;
  isStreaming?: boolean;
}

export function ChatMessage({
  role,
  content,
  timestamp,
  model,
  isStreaming,
}: ChatMessageProps) {
  const isUser = role === "user";

  const renderContent = () => {
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = codeBlockRegex.exec(content)) !== null) {
      if (match.index > lastIndex) {
        parts.push({
          type: "text",
          content: content.substring(lastIndex, match.index),
        });
      }

      parts.push({
        type: "code",
        language: match[1] || "text",
        content: match[2].trim(),
      });

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < content.length) {
      parts.push({
        type: "text",
        content: content.substring(lastIndex),
      });
    }

    if (parts.length === 0) {
      parts.push({ type: "text", content });
    }

    return parts.map((part, index) => {
      if (part.type === "code") {
        return (
          <Card key={index} className="p-4 my-2 bg-muted/50">
            <div className="flex items-center justify-between mb-2">
              <Badge variant="outline" className="text-xs font-mono">
                {part.language}
              </Badge>
              <div className="flex gap-2">
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  onClick={() => navigator.clipboard.writeText(part.content)}
                  data-testid="button-copy-code"
                >
                  <Copy className="h-3 w-3" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  data-testid="button-execute-code"
                >
                  <Play className="h-3 w-3" />
                </Button>
              </div>
            </div>
            <pre className="text-sm font-mono overflow-x-auto">
              <code>{part.content}</code>
            </pre>
          </Card>
        );
      }
      return (
        <p key={index} className="whitespace-pre-wrap">
          {part.content}
        </p>
      );
    });
  };

  return (
    <div
      className={`flex gap-4 ${isUser ? "justify-end" : "justify-start"}`}
      data-testid={`message-${role}`}
    >
      {!isUser && (
        <Avatar className="h-8 w-8 flex-shrink-0">
          <AvatarFallback className="bg-primary text-primary-foreground text-xs">
            AI
          </AvatarFallback>
        </Avatar>
      )}

      <div className={`flex-1 max-w-3xl ${isUser ? "flex justify-end" : ""}`}>
        <div
          className={`${
            isUser
              ? "bg-primary text-primary-foreground rounded-lg p-4"
              : "space-y-2"
          }`}
        >
          {renderContent()}
          {isStreaming && (
            <span className="inline-block w-2 h-4 bg-current animate-pulse ml-1" />
          )}
        </div>
        {timestamp && (
          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
            <span>{timestamp}</span>
            {model && !isUser && (
              <>
                <span>•</span>
                <span>{model}</span>
              </>
            )}
          </div>
        )}
      </div>

      {isUser && (
        <Avatar className="h-8 w-8 flex-shrink-0">
          <AvatarFallback className="bg-secondary text-xs">
            You
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
