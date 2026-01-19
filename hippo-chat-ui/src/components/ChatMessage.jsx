export default function ChatMessage({ role, text }) {
  return (
    <div className={`my-2 flex ${role === "user" ? "justify-end" : "justify-start"}`}>
      <div className={`px-4 py-2 rounded-xl max-w-[75%]
        ${role === "user" ? "bg-hippo text-white" : "bg-gray-100 text-black"}`}>
        {text}
      </div>
    </div>
  );
}
