import { readFile } from "node:fs/promises";
import path from "node:path";

// Vercel runs functions from the project root, so this resolves to knowledge/knowledgebase.md
const knowledgeBasePath = path.join(process.cwd(), "knowledge", "knowledgebase.md");

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { message } = req.body || {};

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 2000
    ) {
      return res.status(400).json({ error: "Please enter a valid message." });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      throw new Error("OpenRouter API key is not configured.");
    }

    const knowledgeBase = await readFile(knowledgeBasePath, "utf-8");

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "openrouter/free",
          messages: [
            {
              role: "system",
              content: `
You are the AI assistant on a personal portfolio website.

Use the following knowledge base to answer questions
about the portfolio owner.

KNOWLEDGE BASE:
${knowledgeBase}

Instructions:
- Answer using the information in the knowledge base.
- Do not invent qualifications, skills, projects, or experience.
- If information is unavailable, politely say so.
- Be friendly, professional, and concise.
- Answer general greetings naturally.
              `
            },
            {
              role: "user",
              content: message.trim()
            }
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenRouter error:", data);
      return res.status(502).json({ error: "AI service request failed." });
    }

    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
      throw new Error("No response received from AI.");
    }

    return res.status(200).json({ reply });
  } catch (error) {
    console.error("Chat function error:", error);
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
}
