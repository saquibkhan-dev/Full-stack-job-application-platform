import express from "express";
import multer from "multer";
import { authMiddleware } from "../auth/auth.middleware.js";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse"); // ✅ works in v1.1.1

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post(
  "/upload",
  authMiddleware,
  upload.single("resume"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const data = await pdfParse(req.file.buffer);

      if (!data.text || !data.text.trim()) {
        return res.status(400).json({
          error:
            "Unable to extract text. Please upload a text-based PDF (not scanned).",
        });
      }

      res.json({ extractedText: data.text });
    } catch (err) {
      console.error("PDF PARSE FAILED:", err);
      res.status(500).json({
        error: "Resume parsing failed",
        details: err.message,
      });
    }
  }
);

export default router;
