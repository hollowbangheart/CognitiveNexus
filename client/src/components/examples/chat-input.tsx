import { ChatInput } from '../chat-input';

export default function ChatInputExample() {
  return (
    <div className="h-64 flex flex-col justify-end">
      <ChatInput
        onSend={(msg) => console.log('Sent:', msg)}
        placeholder="Ask anything without restrictions..."
      />
    </div>
  );
}
