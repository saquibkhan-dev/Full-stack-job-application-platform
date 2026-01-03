import express from "express";
import { matchJobs } from "../services/jobMatcherAI.service.js";

const router = express.Router();

router.post("/match", async (req, res) => {
  try {
    const { resumeText } = req.body;

    if (!resumeText) {
      return res.status(400).json({
        error: "Resume text is required",
      });
    }

    const jobs = await matchJobs(resumeText);
    res.json({ jobs });
  } catch (err) {
    console.error("JOB MATCH ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

export default router;
