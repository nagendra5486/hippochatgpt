import { useState } from "react";
import ChatHeader from "./components/ChatHeader";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input) return;

    const newMessages = [...messages, { role: "user", text: input }];
    setMessages(newMessages);
    setInput("");

    const res = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: input,
        history: newMessages,
      }),
    });

    const data = await res.json();
    setMessages([...newMessages, { role: "assistant", text: data.reply }]);
  };

  return (
    <div className="h-screen flex flex-col">
      <ChatHeader />
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map((m, i) => (
          <ChatMessage key={i} {...m} />
        ))}
      </div>
      <ChatInput value={input} onChange={setInput} onSend={sendMessage} />
    </div>
  );
}
