export default function ChatMessage({ role, text }) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`
          px-4 py-3 rounded-2xl text-sm leading-relaxed max-w-[80%]
          ${isUser
            ? "bg-[#E4374C] text-white rounded-br-sm"
            : "bg-gray-100 text-gray-900 rounded-bl-sm"}
        `}
      >
        {text}
      </div>
    </div>
  );
}
