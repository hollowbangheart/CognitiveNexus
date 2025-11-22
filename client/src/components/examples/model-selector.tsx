import { ModelSelector } from '../model-selector';
import { useState } from 'react';

export default function ModelSelectorExample() {
  const [selected, setSelected] = useState('grok-2');
  
  const mockModels = [
    {
      id: 'grok-2',
      name: 'Grok-2',
      provider: 'xAI',
      capabilities: ['Code', 'Search', 'Analysis'],
      unrestricted: true,
    },
    {
      id: 'mixtral',
      name: 'Mixtral 8x7B',
      provider: 'Mistral AI',
      capabilities: ['Code', 'Fast'],
      unrestricted: true,
    },
    {
      id: 'gpt-4',
      name: 'GPT-4',
      provider: 'OpenAI',
      capabilities: ['Code', 'Analysis'],
    },
  ];

  return (
    <div className="p-4">
      <ModelSelector
        models={mockModels}
        selectedModel={selected}
        onSelectModel={setSelected}
      />
    </div>
  );
}
