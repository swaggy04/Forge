import { describe, expect, it } from "vitest";
import {
  educationSchema,
  generateProjectSecSchema,
  generateSummarySchema,
  generateWorkExpSchema,
  resumeSchema,
} from "@/lib/validation";

describe("validation schemas", () => {
  it("accepts an empty resume-shaped payload for autosave (optional fields)", () => {
    const result = resumeSchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it("rejects invalid photo file type", () => {
    const badFile = new File(["hello"], "note.txt", { type: "text/plain" });
    const result = resumeSchema.safeParse({ photo: badFile });
    expect(result.success).toBe(false);
  });

  it("rejects photo larger than 4MB", () => {
    const bytes = new Uint8Array(4 * 1024 * 1024 + 1);
    const bigFile = new File([bytes], "big.png", { type: "image/png" });
    const result = resumeSchema.safeParse({ photo: bigFile });
    expect(result.success).toBe(false);
  });

  it("requires work experience description length for AI generation", () => {
    const result = generateWorkExpSchema.safeParse({ description: "too short" });
    expect(result.success).toBe(false);
  });

  it("requires project title for AI generation", () => {
    const result = generateProjectSecSchema.safeParse({ title: "A", technologies: "React" });
    expect(result.success).toBe(false);
  });

  it("parses summary generation input with optional sections", () => {
    const result = generateSummarySchema.safeParse({
      jobTitle: "Frontend Engineer",
      skills: [{ name: "React", category: "FRONTEND" }],
    });
    expect(result.success).toBe(true);
  });

  it("accepts education years and location", () => {
    const result = educationSchema.safeParse({
      educations: [
        {
          degree: "B.Tech",
          school: "University",
          city: "Bhubaneswar",
          state: "Odisha",
          startDate: "2021",
          endDate: "2025",
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("rejects non-year education dates", () => {
    const result = educationSchema.safeParse({
      educations: [{ degree: "B.Tech", startDate: "2021-05-01", endDate: "25" }],
    });
    expect(result.success).toBe(false);
  });
});
