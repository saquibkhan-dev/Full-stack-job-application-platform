import express from "express";
import { authMiddleware } from "../auth/auth.middleware.js";
import OpenAI from "openai";

const router = express.Router();

router.post("/optimize", authMiddleware, async (req, res) => {
  try {
    // 🔒 Safety check
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: "OpenAI API key not configured on server",
      });
    }

    const { resumeText } = req.body;

    if (!resumeText || !resumeText.trim()) {
      return res.status(400).json({
        error: "Resume text is required",
      });
    }

    // ✅ Create client INSIDE request
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert resume writer. Improve the resume clearly and professionally.",
        },
        {
          role: "user",
          content: resumeText,
        },
      ],
    });

    res.json({
      optimizedResume: response.choices[0].message.content,
    });
  } catch (err) {
    console.error("OPTIMIZE ERROR:", err);
    res.status(500).json({
      error: "Resume optimization failed",
    });
  }
});

export default router;
