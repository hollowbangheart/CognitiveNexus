import { AppSidebar } from '../app-sidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function AppSidebarExample() {
  const mockConversations = [
    { id: '1', title: 'Wasp removal safety protocols', timestamp: '2 hours ago' },
    { id: '2', title: 'Chemical handling procedures', timestamp: '5 hours ago' },
    { id: '3', title: 'Industrial equipment maintenance', timestamp: 'Yesterday' },
  ];

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <AppSidebar
          conversations={mockConversations}
          activeConversation="1"
          onNewConversation={() => console.log('New conversation')}
          onSelectConversation={(id) => console.log('Selected:', id)}
        />
      </div>
    </SidebarProvider>
  );
}
