import mammoth from "mammoth";
import parsePdf from "../utils/pdfParser.cjs";

export async function parseResume(file) {
  if (!file) {
    throw new Error("No file uploaded");
  }

  // ---------- PDF ----------
  if (file.mimetype === "application/pdf") {
    const text = await parsePdf(file.buffer);
    return text;
  }

  // ---------- DOC / DOCX ----------
  if (file.mimetype.includes("word")) {
    const result = await mammoth.extractRawText({
      buffer: file.buffer,
    });
    return result.value;
  }

  throw new Error("Unsupported file type");
}
