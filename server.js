const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();
const { OpenAI } = require("openai");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/generate", async (req, res) => {
  const { goal, languages, dsa, projects } = req.body;

  const prompt = `
You are a helpful AI career coach.

Goal: ${goal}
Languages: ${languages}
DSA: ${dsa}
Projects: ${projects}

Generate:
1. Personalized career roadmap
2. 7-day learning plan
3. Top 3 resources (with reasons)
4. One action item for this week
`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are an expert AI clarity coach." },
        { role: "user", content: prompt },
      ],
    });

    res.json({ plan: completion.choices[0].message.content });
  } catch (err) {
    console.error("OpenAI Error:", err.message);
    res.status(500).json({ error: "Failed to generate response." });
  }
});

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
