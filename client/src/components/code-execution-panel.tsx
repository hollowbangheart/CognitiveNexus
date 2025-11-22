import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Play, Square, CheckCircle, XCircle, Clock } from "lucide-react";
import { Separator } from "@/components/ui/separator";

type ExecutionStatus = "idle" | "running" | "success" | "error";

interface CodeExecutionPanelProps {
  defaultCode?: string;
  language?: string;
}

export function CodeExecutionPanel({
  defaultCode = "",
  language = "javascript",
}: CodeExecutionPanelProps) {
  const [code, setCode] = useState(defaultCode);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<ExecutionStatus>("idle");
  const [executionTime, setExecutionTime] = useState<number | null>(null);

  const handleExecute = () => {
    setStatus("running");
    setOutput("Executing code...\n");
    
    // Simulate execution
    setTimeout(() => {
      const mockOutput = `> Running ${language} code...\n\nResult: Success\nOutput: Hello from AI-generated tool!\n\nExecution completed.`;
      setOutput(mockOutput);
      setStatus("success");
      setExecutionTime(42);
    }, 1500);
  };

  const handleStop = () => {
    setStatus("idle");
    setOutput(output + "\n\nExecution stopped by user.");
  };

  const statusConfig = {
    idle: { icon: null, color: "text-muted-foreground", label: "Ready" },
    running: { icon: Clock, color: "text-yellow-500", label: "Running" },
    success: { icon: CheckCircle, color: "text-green-500", label: "Success" },
    error: { icon: XCircle, color: "text-red-500", label: "Error" },
  };

  const StatusIcon = statusConfig[status].icon;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Code Execution</CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono text-xs">
              {language}
            </Badge>
            {StatusIcon && (
              <div className="flex items-center gap-1.5">
                <StatusIcon className={`h-4 w-4 ${statusConfig[status].color}`} />
                <span className={`text-sm ${statusConfig[status].color}`}>
                  {statusConfig[status].label}
                </span>
              </div>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Code</span>
            <div className="flex gap-2">
              {status === "running" ? (
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={handleStop}
                  data-testid="button-stop-execution"
                >
                  <Square className="h-4 w-4 mr-1" />
                  Stop
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={handleExecute}
                  data-testid="button-execute-code"
                >
                  <Play className="h-4 w-4 mr-1" />
                  Execute
                </Button>
              )}
            </div>
          </div>
          <Textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="font-mono text-sm min-h-[150px]"
            placeholder="Enter code to execute..."
            data-testid="input-code"
          />
        </div>

        <Separator />

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Output</span>
            {executionTime && (
              <span className="text-xs text-muted-foreground">
                {executionTime}ms
              </span>
            )}
          </div>
          <div className="bg-muted/50 rounded-md p-3 min-h-[120px] font-mono text-sm">
            {output || (
              <span className="text-muted-foreground">
                Output will appear here...
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
