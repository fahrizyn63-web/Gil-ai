require("dotenv").config();
const express = require("express");
const OpenAI = require("openai");
const path = require("path");

const app = express();
const PORT = 8890;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1"
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: "Jawab dengan rapi, gunakan paragraf dan poin bernomor jika perlu."
        },
        { role: "user", content: message }
      ]
    });

    res.json({
      reply: completion.choices[0].message.content
    });

  } catch (error) {
    console.error(error.message);
    res.json({
      reply: "⚠ Terjadi error pada server."
    });
  }
});

app.listen(PORT, () => {
  console.log(`🔥 AI jalan di http://127.0.0.1:${PORT}`);
});
