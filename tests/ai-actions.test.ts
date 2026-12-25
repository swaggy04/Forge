import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  generateContent: vi.fn(),
  auth: vi.fn(),
  enforceRateLimit: vi.fn(),
}));

vi.mock("@/lib/gemini", () => ({
  ai: {
    models: {
      generateContent: mocks.generateContent,
    },
  },
}));

vi.mock("@clerk/nextjs/server", () => ({
  auth: mocks.auth,
}));

vi.mock("@/lib/rate-limit", () => ({
  enforceRateLimit: mocks.enforceRateLimit,
}));

import { generateProjectDescription, generateSummary, generateWorkExp } from "@/app/(main)/editor/forms/action";
import type { GenerateSummaryValues } from "@/lib/validation";

describe("AI actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.auth.mockResolvedValue({ userId: "user-1" });
    mocks.enforceRateLimit.mockResolvedValue({ ok: true, remaining: 9 });
  });

  it("rejects unauthenticated AI requests", async () => {
    mocks.auth.mockResolvedValue({ userId: null });
    await expect(generateSummary({ jobTitle: "Engineer" })).rejects.toThrow("User is not authenticated");
    expect(mocks.generateContent).not.toHaveBeenCalled();
  });

  it("generateSummary rejects when no meaningful input is provided", async () => {
    await expect(generateSummary({} as GenerateSummaryValues)).rejects.toThrow("Please provide some resume information first.");
    expect(mocks.generateContent).not.toHaveBeenCalled();
  });

  it("generateSummary formats skills as readable names (not [object Object])", async () => {
    mocks.generateContent.mockResolvedValue({ text: "A strong engineer." });

    await generateSummary({
      jobTitle: "Frontend Engineer",
      skills: [
        { name: "React", category: "FRONTEND" },
        { name: "TypeScript", category: "LANGUAGE" },
      ],
    });

    const prompt = mocks.generateContent.mock.calls[0][0].contents as string;
    expect(prompt).toContain("React");
    expect(prompt).toContain("TypeScript");
    expect(prompt).not.toContain("[object Object]");
  });

  it("generateWorkExp rejects too-short descriptions", async () => {
    await expect(generateWorkExp({ description: "short" })).rejects.toThrow();
    expect(mocks.generateContent).not.toHaveBeenCalled();
  });

  it("generateWorkExp returns trimmed model output", async () => {
    mocks.generateContent.mockResolvedValue({ text: "  - Built APIs\n- Improved performance  " });
    const result = await generateWorkExp({ description: "Built backend APIs and improved performance for users." });
    expect(result).toBe("- Built APIs\n- Improved performance");
  });

  it("generateProjectDescription rejects missing title", async () => {
    await expect(generateProjectDescription({ title: "A" })).rejects.toThrow();
    expect(mocks.generateContent).not.toHaveBeenCalled();
  });

  it("generateProjectDescription returns trimmed model output", async () => {
    mocks.generateContent.mockResolvedValue({ text: " - Built a resume builder\n " });
    const result = await generateProjectDescription({ title: "Forge", technologies: "Next.js, Prisma" });
    expect(result).toBe("- Built a resume builder");
  });
});
