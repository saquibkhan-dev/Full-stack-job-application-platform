import express from "express";
import { optimizeResume } from "../services/resumeOptimizerAI.service.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { resumeText } = req.body;

    if (!resumeText || resumeText.trim().length === 0) {
      return res.status(400).json({
        error: "Resume text is missing. Upload resume first.",
      });
    }

    const optimizedResume = await optimizeResume(resumeText);

    res.json({ optimizedResume });
  } catch (err) {
    console.error("OPTIMIZE ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

export default router;
