export default function ChatInput({ value, onChange, onSend }) {
  return (
    <div className="border-t bg-white">
      <div className="max-w-3xl mx-auto px-4 py-3 flex gap-2">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSend()}
          placeholder="Ask Hippo AI..."
          className="
            flex-1 px-4 py-3 rounded-xl border
            focus:outline-none focus:ring-2
            focus:ring-[#E4374C]/40
          "
        />
        <button
          onClick={onSend}
          className="
            px-6 py-3 rounded-xl font-semibold
            bg-[#E4374C] text-white
            hover:opacity-90 transition
          "
        >
          Send
        </button>
      </div>
    </div>
  );
}
