export function safeJsonParse(text) {
  if (!text) {
    throw new Error("Empty AI response");
  }

  // Remove markdown code fences if present
  const cleaned = text
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch (err) {
    console.error("RAW AI RESPONSE:\n", text);
    throw new Error("AI returned invalid JSON");
  }
}
