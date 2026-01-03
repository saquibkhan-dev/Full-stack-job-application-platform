import express from "express";
import { authMiddleware } from "../auth/auth.middleware.js";
import OpenAI from "openai";

const router = express.Router();

router.post("/jobs/match", authMiddleware, async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: "OpenAI key missing" });
    }

    const { resumeText } = req.body;

    if (!resumeText || !resumeText.trim()) {
      return res.status(400).json({ error: "Resume text required" });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a job matching engine. Respond ONLY with a valid JSON array. No text, no explanation.",
        },
        {
          role: "user",
          content: `
Based on this resume, return exactly 5 jobs in this JSON format:

[
  { "role": "string", "company": "string", "matchScore": number }
]

Resume:
${resumeText}
          `,
        },
      ],
    });

    const raw = response.choices[0].message.content;

    // 🔒 SAFE JSON EXTRACTION
    const jsonMatch = raw.match(/\[[\s\S]*\]/);

    if (!jsonMatch) {
      return res.status(500).json({
        error: "AI did not return valid JSON",
      });
    }

    const jobs = JSON.parse(jsonMatch[0]);

    res.json({ jobs });
  } catch (err) {
    console.error("JOB MATCH ERROR:", err);
    res.status(500).json({
      error: "Job matching failed",
    });
  }
});

export default router;
