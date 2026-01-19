import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/chat", async (req, res) => {
  const { message, history = [] } = req.body;

  const prompt = `
You are Hippo AI Assistant from HippoTutorials.
Explain clearly like ChatGPT.
Use professional tone.
Brand color reference: #E4374C.

Conversation:
${history.map(h => `${h.role}: ${h.text}`).join("\n")}

User: ${message}
Assistant:
`;

  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "llama3",
      prompt,
      stream: false,
    }),
  });

  const data = await response.json();
  res.json({ reply: data.response });
});

app.listen(5000, () =>
  console.log("🦛 Hippo AI Server running on 5000")
);
