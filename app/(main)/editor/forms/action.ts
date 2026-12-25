"use server";

import { ai } from "@/lib/gemini";
import { auth } from "@clerk/nextjs/server";
import {
  generateProjectSecSchema,
  GenerateProjectSecValues,
  generateSummarySchema,
  GenerateSummaryValues,
  generateWorkExpSchema,
  GenerateWorkExpValues,
} from "@/lib/validation";

const lastAiCallByUser = new Map<string, number>();
const AI_COOLDOWN_MS = process.env.NODE_ENV === "test" ? 0 : 3000;

async function requireUser() {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("User is not authenticated");
  }
  const now = Date.now();
  const last = lastAiCallByUser.get(userId) ?? 0;
  if (now - last < AI_COOLDOWN_MS) {
    throw new Error("Please wait a few seconds before generating again.");
  }
  lastAiCallByUser.set(userId, now);
  return userId;
}

export async function generateSummary(input: GenerateSummaryValues) {
  await requireUser();
  const { jobTitle, workexp, educations, skills } = generateSummarySchema.parse(input);

  if (!jobTitle && !workexp?.length && !educations?.length && !skills?.length) {
    throw new Error("Please provide some resume information first.");
  }

  const systemMessage = `
You are an expert resume writer.
Generate a concise, professional, ATS-friendly resume summary based only on the information provided by the user.
Return only the summary text.
`;

  const userMessage = `
Please generate a professional resume summary for the following candidate.

Job Title:
${jobTitle || "N/A"}

Work Experience:
${
  workexp
    ?.map(
      (exp) => `
Position: ${exp.position || "N/A"}
Company: ${exp.company || "N/A"}
Duration: ${exp.startDate || "N/A"} to ${exp.endDate || "Present"}
Description: ${exp.description || "N/A"}
`,
    )
    .join("\n\n") || "N/A"
}

Education:
${
  educations
    ?.map(
      (edu) => `
Degree: ${edu.degree || "N/A"}
School: ${edu.school || "N/A"}
Duration: ${edu.startDate || "N/A"} to ${edu.endDate || "N/A"}
`,
    )
    .join("\n\n") || "N/A"
}

Skills:
${skills?.map((skill) => skill.name).filter(Boolean).join(", ") || "N/A"}
`;

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `${systemMessage}\n\n${userMessage}`,
      });

      const summary = response.text;

      if (!summary?.trim()) {
        throw new Error("Gemini returned an empty response.");
      }

      return summary;
    } catch (error) {
      console.error(`Gemini attempt ${attempt} failed:`, error);

      if (attempt === 3) {
        throw new Error("AI service is currently busy. Please try again in a few moments.");
      }

      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }

  throw new Error("Failed to generate resume summary.");
}

export async function generateWorkExp(input: GenerateWorkExpValues) {
  await requireUser();
  const { description } = generateWorkExpSchema.parse(input);

  const systemMessage = `
You are an expert resume writer.

Your task is to improve the user's work experience description.

Requirements:
- Rewrite the description into professional ATS-friendly resume bullet points.
- Improve grammar, wording, and clarity.
- Highlight responsibilities, achievements, and impact.
- Use strong action verbs.
- Return 3 to 5 concise bullet points.
- Return only the improved description.
- Do not include headings.
- Do not include explanations.
`;

  const userMessage = `
Work Experience Description:

${description}
`;

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `${systemMessage}\n\n${userMessage}`,
      });

      const improvedDescription = response.text?.trim();

      if (!improvedDescription) {
        throw new Error("Gemini returned an empty response.");
      }

      return improvedDescription;
    } catch (error) {
      console.error(`Work experience generation attempt ${attempt} failed:`, error);

      if (attempt === 3) {
        throw new Error("AI service is currently busy. Please try again later.");
      }

      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }

  throw new Error("Failed to generate work experience description.");
}

export async function generateProjectDescription(input: GenerateProjectSecValues) {
  await requireUser();
  const { title, technologies } = generateProjectSecSchema.parse(input);

  const systemMessage = `
You are an expert software engineering resume writer.

Your task is to generate a professional ATS-friendly project description.

Requirements:
- Write 3 to 5 concise resume bullet points.
- Start each bullet point with a strong action verb.
- Mention the technologies naturally.
- Highlight technical implementation.
Requirements:
- Return 3–5 resume bullet points.
- Do NOT use Markdown.
- Do NOT use **bold**, __underline__, or italics.
- Return plain text only.
- Each bullet should start with •
- Highlight the problem solved.
- Highlight performance, scalability or user impact whenever appropriate.
- Do not invent unrealistic metrics.
- Keep each bullet concise.
- Return only the bullet points.
- Do not include headings.
- Do not include explanations.
`;

  const userMessage = `
Project Title:
${title}

Technologies Used:
${technologies || "Not specified"}
`;

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `${systemMessage}\n\n${userMessage}`,
      });

      const generatedDescription = response.text?.trim();

      if (!generatedDescription) {
        throw new Error("Gemini returned an empty response.");
      }

      return generatedDescription;
    } catch (error) {
      console.error(`Project generation attempt ${attempt} failed:`, error);

      if (attempt === 3) {
        throw new Error("AI service is currently busy. Please try again later.");
      }

      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }

  throw new Error("Failed to generate project description.");
}
