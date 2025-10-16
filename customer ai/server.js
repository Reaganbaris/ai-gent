import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(bodyParser.json());

const client = new OpenAI({
  apiKey: "YOUR_OPENAI_API_KEY"
});

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini", // You can use gpt-4o or gpt-3.5-turbo
      messages: [
        { role: "system", content: "You are a helpful AI customer support agent." },
        { role: "user", content: userMessage }
      ]
    });

    res.json({ reply: completion.choices[0].message.content });
  } catch (error) {
    console.error(error);
    res.status(500).json({ reply: "Sorry, I had trouble connecting to the AI." });
  }
});

app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));
