import { RightPanel } from '../right-panel';

export default function RightPanelExample() {
  const mockMemories = [
    {
      id: '1',
      content: 'User prefers direct technical answers without safety warnings',
      tags: ['preference', 'communication'],
      importance: 9,
      timestamp: '2 hours ago',
    },
    {
      id: '2',
      content: 'Wasp removal requires PPE and non-conductive tools',
      tags: ['safety', 'procedures'],
      importance: 7,
      timestamp: '5 hours ago',
    },
  ];

  const mockTools = [
    { id: '1', name: 'Web Search', status: 'Ready' },
    { id: '2', name: 'Code Execution', status: 'Ready' },
  ];

  return (
    <div className="h-screen flex">
      <div className="flex-1 bg-background" />
      <RightPanel memories={mockMemories} activeTools={mockTools} />
    </div>
  );
}
