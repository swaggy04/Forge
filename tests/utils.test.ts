import { describe, expect, it } from "vitest";
import { fileReplacer, formatResumeYear, mapToResumeValues, parseResumeYear } from "@/lib/utils";

describe("utils", () => {
  it("fileReplacer serializes File metadata", () => {
    const file = new File(["abc"], "photo.png", { type: "image/png" });
    const serialized = JSON.stringify({ photo: file }, fileReplacer);
    const parsed = JSON.parse(serialized) as { photo: { name: string; type: string; size: number } };
    expect(parsed.photo.name).toBe("photo.png");
    expect(parsed.photo.type).toBe("image/png");
    expect(parsed.photo.size).toBe(3);
  });

  it("mapToResumeValues maps server data to editor values", () => {
    const mapped = mapToResumeValues({
      id: "r1",
      userId: "u1",
      title: "My Resume",
      description: "desc",
      photoUrl: "https://example.com/photo.png",
      colorHex: "#000000",
      borderStyle: "squircle",
      summary: "summary",
      firstName: "Jane",
      lastName: "Doe",
      jobTitle: "Engineer",
      city: "NYC",
      country: "US",
      phone: "123",
      email: "jane@example.com",
      createdAt: new Date("2026-01-01T00:00:00Z"),
      updatedAt: new Date("2026-01-02T00:00:00Z"),
      workExperiences: [
        {
          id: "w1",
          position: "Dev",
          company: "Acme",
          description: "Did stuff",
          startDate: new Date("2024-01-10T00:00:00Z"),
          endDate: null,
          resumeId: "r1",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      educations: [
        {
          id: "e1",
          degree: "BSc",
          school: "Uni",
          city: "Bhubaneswar",
          state: "Odisha",
          startDate: new Date("2020-01-01T00:00:00Z"),
          endDate: new Date("2024-01-01T00:00:00Z"),
          resumeId: "r1",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      projects: [
        {
          id: "p1",
          title: "Forge",
          technologies: "Next.js",
          githubUrl: "https://github.com/x/y",
          liveUrl: "https://example.com",
          description: "Built it",
          resumeId: "r1",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      skills: [{ id: "s1", name: "TypeScript", category: "LANGUAGE", order: 0, resumeId: "r1" }],
    } as unknown as Parameters<typeof mapToResumeValues>[0]);

    expect(mapped.id).toBe("r1");
    expect(mapped.photo).toBe("https://example.com/photo.png");
    expect(mapped.workexp?.[0].startDate).toBe("2024-01-10");
    expect(mapped.workexp?.[0].endDate).toBeUndefined();
    expect(mapped.educations?.[0].startDate).toBe("2020");
    expect(mapped.educations?.[0].endDate).toBe("2024");
    expect(mapped.educations?.[0].city).toBe("Bhubaneswar");
    expect(mapped.educations?.[0].state).toBe("Odisha");
    expect(mapped.projects?.[0].githubUrl).toBe("https://github.com/x/y");
    expect(mapped.skills?.[0]).toEqual({ name: "TypeScript", category: "LANGUAGE" });
  });

  it("parses and formats resume years", () => {
    expect(parseResumeYear("2022")?.toISOString()).toBe("2022-01-01T00:00:00.000Z");
    expect(parseResumeYear("")).toBeUndefined();
    expect(parseResumeYear("22")).toBeUndefined();
    expect(formatResumeYear("2022")).toBe("2022");
    expect(formatResumeYear("2020-05-10T00:00:00.000Z")).toBe("2020");
    expect(formatResumeYear("")).toBeUndefined();
  });
});
