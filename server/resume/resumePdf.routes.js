import express from "express";
import PDFDocument from "pdfkit";
import { authMiddleware } from "../auth/auth.middleware.js";

const router = express.Router();

router.post(
  "/resume/pdf",
  authMiddleware,
  async (req, res) => {
    try {
      const { resumeText } = req.body;

      if (!resumeText || !resumeText.trim()) {
        return res
          .status(400)
          .json({ error: "Resume text required" });
      }

      const doc = new PDFDocument({
        margin: 50,
        size: "A4",
      });

      res.setHeader(
        "Content-Type",
        "application/pdf"
      );
      res.setHeader(
        "Content-Disposition",
        "attachment; filename=optimized_resume.pdf"
      );

      doc.pipe(res);

      doc
        .fontSize(16)
        .text("Optimized Resume", {
          align: "center",
        });

      doc.moveDown();

      doc
        .fontSize(11)
        .text(resumeText, {
          align: "left",
        });

      doc.end();
    } catch (err) {
      console.error("PDF ERROR:", err);
      res
        .status(500)
        .json({ error: "PDF generation failed" });
    }
  }
);

export default router;
