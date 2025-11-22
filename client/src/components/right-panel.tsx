import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Brain, Wrench, Activity } from "lucide-react";
import { MemoryItem } from "./memory-item";
import { ScrollArea } from "@/components/ui/scroll-area";

interface RightPanelProps {
  memories: Array<{
    id: string;
    content: string;
    tags: string[];
    importance: number;
    timestamp: string;
  }>;
  activeTools: Array<{
    id: string;
    name: string;
    status: string;
  }>;
}

export function RightPanel({ memories, activeTools }: RightPanelProps) {
  return (
    <div className="w-[340px] border-l border-border bg-card p-4 flex flex-col h-full">
      <Tabs defaultValue="memory" className="flex-1 flex flex-col">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="memory" className="text-xs">
            <Brain className="h-3 w-3 mr-1" />
            Memory
          </TabsTrigger>
          <TabsTrigger value="tools" className="text-xs">
            <Wrench className="h-3 w-3 mr-1" />
            Tools
          </TabsTrigger>
          <TabsTrigger value="system" className="text-xs">
            <Activity className="h-3 w-3 mr-1" />
            System
          </TabsTrigger>
        </TabsList>

        <TabsContent value="memory" className="flex-1 mt-4">
          <ScrollArea className="h-[calc(100vh-200px)]">
            <div className="space-y-3">
              {memories.map((memory) => (
                <MemoryItem key={memory.id} {...memory} />
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="tools" className="flex-1 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Active Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {activeTools.map((tool) => (
                  <div
                    key={tool.id}
                    className="flex items-center justify-between p-2 rounded-md bg-muted/50"
                  >
                    <span className="text-sm font-medium">{tool.name}</span>
                    <Badge variant="outline" className="text-xs">
                      {tool.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="flex-1 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">System Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Connection</span>
                <Badge variant="outline" className="bg-green-500/10 text-green-500">
                  Connected
                </Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Memory Usage</span>
                <span className="font-medium">234 / 10000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tools Loaded</span>
                <span className="font-medium">{activeTools.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Model</span>
                <span className="font-medium">Grok-2</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
