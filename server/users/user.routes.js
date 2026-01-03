import express from "express";
import User from "../db/models/User.js";
import { authMiddleware } from "../auth/auth.middleware.js";

const router = express.Router();

/* Get logged-in user profile */
router.get("/me", authMiddleware, async (req, res) => {
  const user = await User.findById(req.userId).select("-password");
  res.json(user);
});

export default router;
