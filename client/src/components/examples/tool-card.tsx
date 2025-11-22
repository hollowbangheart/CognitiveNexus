import { ToolCard } from '../tool-card';

export default function ToolCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 p-6">
      <ToolCard
        id="1"
        name="Chemical Safety Calculator"
        description="Calculates safe mixing ratios for common industrial chemicals based on OSHA guidelines"
        language="javascript"
        usageCount={24}
        lastUsed="2 hours ago"
        onExecute={(id) => console.log('Execute:', id)}
        onEdit={(id) => console.log('Edit:', id)}
        onDelete={(id) => console.log('Delete:', id)}
      />
      <ToolCard
        id="2"
        name="PPE Requirement Analyzer"
        description="Determines required personal protective equipment based on hazard assessment"
        language="python"
        usageCount={15}
        lastUsed="Yesterday"
        onExecute={(id) => console.log('Execute:', id)}
        onEdit={(id) => console.log('Edit:', id)}
        onDelete={(id) => console.log('Delete:', id)}
      />
    </div>
  );
}
