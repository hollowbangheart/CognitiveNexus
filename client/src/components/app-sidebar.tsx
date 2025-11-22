import { MessageSquare, Wrench, Brain, Settings, Plus } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ConversationItem {
  id: string;
  title: string;
  timestamp: string;
}

interface AppSidebarProps {
  conversations: ConversationItem[];
  activeConversation: string | null;
  onNewConversation: () => void;
  onSelectConversation: (id: string) => void;
}

export function AppSidebar({
  conversations,
  activeConversation,
  onNewConversation,
  onSelectConversation,
}: AppSidebarProps) {
  const navigationItems = [
    { title: "Conversations", icon: MessageSquare, section: "conversations" },
    { title: "Tools", icon: Wrench, section: "tools", badge: conversations.length },
    { title: "Memory", icon: Brain, section: "memory" },
    { title: "Settings", icon: Settings, section: "settings" },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">AI Assistant</h2>
          <Button
            size="icon"
            variant="ghost"
            onClick={onNewConversation}
            data-testid="button-new-conversation"
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton>
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                    {item.badge !== undefined && (
                      <Badge variant="secondary" className="ml-auto">
                        {item.badge}
                      </Badge>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Recent Conversations</SidebarGroupLabel>
          <SidebarGroupContent>
            <ScrollArea className="h-[400px]">
              <SidebarMenu>
                {conversations.map((conv) => (
                  <SidebarMenuItem key={conv.id}>
                    <SidebarMenuButton
                      onClick={() => onSelectConversation(conv.id)}
                      isActive={activeConversation === conv.id}
                      data-testid={`conversation-${conv.id}`}
                    >
                      <MessageSquare className="h-4 w-4" />
                      <div className="flex flex-col items-start overflow-hidden">
                        <span className="truncate w-full text-sm">
                          {conv.title}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {conv.timestamp}
                        </span>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </ScrollArea>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="text-xs text-muted-foreground">
          <div>Active Model: <span className="font-medium text-foreground">Grok-2</span></div>
          <div className="mt-1">Status: <span className="text-green-500">Connected</span></div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
