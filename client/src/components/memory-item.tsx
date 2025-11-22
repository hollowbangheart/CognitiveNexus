import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Tag } from "lucide-react";

interface MemoryItemProps {
  id: string;
  content: string;
  tags?: string[];
  importance: number;
  timestamp: string;
}

export function MemoryItem({
  id,
  content,
  tags = [],
  importance,
  timestamp,
}: MemoryItemProps) {
  const importanceColor = 
    importance >= 8 ? "text-red-500" :
    importance >= 5 ? "text-yellow-500" :
    "text-muted-foreground";

  return (
    <Card className="hover-elevate" data-testid={`memory-${id}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Brain className={`h-5 w-5 flex-shrink-0 mt-0.5 ${importanceColor}`} />
          <div className="flex-1 space-y-2">
            <p className="text-sm leading-relaxed">{content}</p>
            
            {tags.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <Tag className="h-3 w-3 text-muted-foreground" />
                {tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
            
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{timestamp}</span>
              <span>Importance: {importance}/10</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
