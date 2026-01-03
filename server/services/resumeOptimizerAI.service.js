import { getOpenAIClient } from "../utils/openaiClient.js";

export async function optimizeResume(resumeText) {
  if (!resumeText) {
    throw new Error("Resume text is required");
  }

  const openai = getOpenAIClient();

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are a professional resume writer and ATS optimization expert.",
      },
      {
        role: "user",
        content: `
Rewrite and optimize the following resume to improve:
- ATS score
- Keyword relevance
- Quantified achievements
- Clarity and impact

Return ONLY the optimized resume text.
Do not include explanations.

Resume:
${resumeText}
`,
      },
    ],
  });

  return response.choices[0].message.content;
}
