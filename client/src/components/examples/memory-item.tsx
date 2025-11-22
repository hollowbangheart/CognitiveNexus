import { MemoryItem } from '../memory-item';

export default function MemoryItemExample() {
  return (
    <div className="space-y-3 p-6 max-w-2xl">
      <MemoryItem
        id="1"
        content="User prefers direct technical answers without safety warnings for professional safety consulting work"
        tags={["preference", "communication"]}
        importance={9}
        timestamp="2 hours ago"
      />
      <MemoryItem
        id="2"
        content="Wasp removal requires PPE: face shield, insulated gloves, non-conductive tools when near electrical equipment"
        tags={["safety", "procedures", "wasps"]}
        importance={7}
        timestamp="5 hours ago"
      />
      <MemoryItem
        id="3"
        content="User is a professional safety consultant specializing in industrial hazard assessment"
        tags={["context", "professional"]}
        importance={8}
        timestamp="Yesterday"
      />
    </div>
  );
}
