import express from "express";
import Application from "../db/models/Application.js";
import { authMiddleware } from "../auth/auth.middleware.js";

const router = express.Router();

/* APPLY FOR JOB */
router.post("/apply", authMiddleware, async (req, res) => {
  const { role, company, matchScore } = req.body;

  const app = await Application.create({
    userId: req.userId,
    role,
    company,
    matchScore,
  });

  res.json({ success: true, application: app });
});

/* GET MY APPLICATIONS */
router.get("/", authMiddleware, async (req, res) => {
  const apps = await Application.find({ userId: req.userId }).sort({
    createdAt: -1,
  });

  res.json(apps);
});

export default router;
