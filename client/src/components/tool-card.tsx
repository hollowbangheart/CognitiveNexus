import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Edit, Trash2, Code } from "lucide-react";

interface ToolCardProps {
  id: string;
  name: string;
  description: string;
  language: string;
  usageCount: number;
  lastUsed?: string;
  onExecute: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ToolCard({
  id,
  name,
  description,
  language,
  usageCount,
  lastUsed,
  onExecute,
  onEdit,
  onDelete,
}: ToolCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`tool-card-${id}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <Code className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">{name}</CardTitle>
          </div>
          <Badge variant="outline" className="text-xs font-mono">
            {language}
          </Badge>
        </div>
        <CardDescription className="line-clamp-2">{description}</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <div>
            <span className="font-medium text-foreground">{usageCount}</span> uses
          </div>
          {lastUsed && (
            <div>
              Last used: <span className="font-medium text-foreground">{lastUsed}</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex gap-2">
        <Button
          size="sm"
          onClick={() => onExecute(id)}
          data-testid={`button-execute-${id}`}
        >
          <Play className="h-4 w-4 mr-1" />
          Execute
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => onEdit(id)}
          data-testid={`button-edit-${id}`}
        >
          <Edit className="h-4 w-4 mr-1" />
          Edit
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onDelete(id)}
          data-testid={`button-delete-${id}`}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
