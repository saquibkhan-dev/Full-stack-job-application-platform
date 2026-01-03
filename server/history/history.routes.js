import express from "express";
import Analysis from "../db/models/Analysis.js";
import { authMiddleware } from "../auth/auth.middleware.js";

const router = express.Router();

/* SAVE analysis (USER-WISE) */
router.post("/", authMiddleware, async (req, res) => {
  const { resumeText, optimizedResume, jobs } = req.body;

  const record = await Analysis.create({
    userId: req.userId, // 🔥 JWT se user
    resumeText,
    optimizedResume,
    jobs,
  });

  res.json({ success: true, record });
});

/* GET my analysis history */
router.get("/", authMiddleware, async (req, res) => {
  const history = await Analysis.find({ userId: req.userId }).sort({
    createdAt: -1,
  });

  res.json(history);
});

export default router;
