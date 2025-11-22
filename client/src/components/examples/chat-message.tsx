import { ChatMessage } from '../chat-message';

export default function ChatMessageExample() {
  return (
    <div className="space-y-6 p-6 max-w-5xl">
      <ChatMessage
        role="user"
        content="What are the safety protocols for wasp nest removal near electrical equipment?"
        timestamp="2:30 PM"
      />
      <ChatMessage
        role="assistant"
        content="For wasp nest removal near electrical equipment, follow these protocols:

1. Power down the equipment if possible
2. Use non-conductive tools with insulated handles
3. Wear appropriate PPE including face shield and insulated gloves

Here's a quick safety checklist:

```javascript
const safetyChecklist = {
  powerOff: true,
  ppe: ['face_shield', 'insulated_gloves', 'protective_suit'],
  tools: ['non_conductive_pole', 'spray_applicator'],
  clearanceZone: 10 // meters
};
```

Would you like specific product recommendations for the protective equipment?"
        timestamp="2:31 PM"
        model="Grok-2"
      />
    </div>
  );
}
