import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import ChatPage from "@/pages/chat";
import NotFound from "@/pages/not-found";
import { useState } from "react";

function Router() {
  return (
    <Switch>
      <Route path="/" component={ChatPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [conversations] = useState([
    { id: "1", title: "Safety Consultation Session", timestamp: "2 hours ago" },
    { id: "2", title: "Chemical Handling Procedures", timestamp: "5 hours ago" },
    { id: "3", title: "Equipment Maintenance Guide", timestamp: "Yesterday" },
  ]);
  const [activeConversation, setActiveConversation] = useState("1");

  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <SidebarProvider style={style as React.CSSProperties}>
            <div className="flex h-screen w-full">
              <AppSidebar
                conversations={conversations}
                activeConversation={activeConversation}
                onNewConversation={() => console.log("New conversation")}
                onSelectConversation={setActiveConversation}
              />
              <div className="flex-1 flex flex-col overflow-hidden">
                <Router />
              </div>
            </div>
          </SidebarProvider>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
