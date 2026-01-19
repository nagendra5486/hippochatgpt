export default function ChatInput({ value, onChange, onSend }) {
  return (
    <div className="border-t p-4 flex gap-2">
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Ask Hippo AI..."
        className="flex-1 border rounded-lg px-4 py-2"
      />
      <button
        onClick={onSend}
        className="bg-hippo text-white px-6 rounded-lg"
      >
        Send
      </button>
    </div>
  );
}
