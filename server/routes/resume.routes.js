import express from "express";
import { upload } from "../middleware/upload.middleware.js";
import { parseResume } from "../services/resumeParser.service.js";

const router = express.Router();

router.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    const text = await parseResume(req.file);
    res.json({ extractedText: text });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
