import { getOpenAIClient } from "../utils/openaiClient.js";

export async function analyzeATS(resumeText) {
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
          "You are an ATS (Applicant Tracking System) analyzer used by hiring platforms.",
      },
      {
        role: "user",
        content: `
Analyze the following resume and return ONLY valid JSON.

JSON format:
{
  "score": number,
  "missingKeywords": string[],
  "issues": [
    {
      "category": string,
      "message": string,
      "impact": "High" | "Medium" | "Low"
    }
  ]
}

Resume:
${resumeText}
`,
      },
    ],
  });

  return safeJsonParse(response.choices[0].message.content);

}
