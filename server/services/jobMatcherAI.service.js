import { getOpenAIClient } from "../utils/openaiClient.js";
import { safeJsonParse } from "../utils/safeJson.js";

export async function matchJobs(resumeText) {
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
          "You are a job matching engine used by recruitment platforms.",
      },
      {
        role: "user",
        content: `
Based on the following resume, suggest 6 relevant job opportunities.

Return ONLY raw valid JSON.
Do NOT wrap the response in Markdown, code blocks, or backticks.

JSON format:
[
  {
    "role": string,
    "company": string,
    "matchScore": number,
    "skills": string[]
  }
]

Resume:
${resumeText}
`,
      },
    ],
  });

  return safeJsonParse(response.choices[0].message.content);
}
