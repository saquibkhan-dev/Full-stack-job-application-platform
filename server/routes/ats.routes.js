import express from "express";
import { analyzeATS } from "../services/atsAI.service.js";

const router = express.Router();

router.post("/analyze", async (req, res) => {
  try {
    const { resumeText } = req.body;
    const result = await analyzeATS(resumeText);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
