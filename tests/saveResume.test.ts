import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  auth: vi.fn(),
  findUnique: vi.fn(),
  update: vi.fn(),
  create: vi.fn(),
  del: vi.fn(),
  put: vi.fn(),
}));

vi.mock("@clerk/nextjs/server", () => ({
  auth: mocks.auth,
}));

vi.mock("@vercel/blob", () => ({
  del: mocks.del,
  put: mocks.put,
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    resume: {
      findUnique: mocks.findUnique,
      update: mocks.update,
      create: mocks.create,
    },
  },
}));

import { saveResume } from "@/app/(main)/editor/actions";
import type { ResumeValues } from "@/lib/validation";

describe("saveResume", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.auth.mockResolvedValue({ userId: "user-1" });
  });

  it("rejects unauthenticated users", async () => {
    mocks.auth.mockResolvedValue({ userId: null });
    await expect(saveResume({ title: "x" } as unknown as ResumeValues)).rejects.toThrow("User is not authenticated");
    expect(mocks.create).not.toHaveBeenCalled();
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it("creates a resume scoped to the authenticated user", async () => {
    mocks.create.mockResolvedValue({ id: "new-id" });

    const result = await saveResume({
      title: "My Resume",
      description: "desc",
      workexp: [],
      educations: [],
      projects: [],
      skills: [],
    } as unknown as ResumeValues);

    expect(result).toEqual({ id: "new-id" });
    expect(mocks.create).toHaveBeenCalledTimes(1);
    const arg = mocks.create.mock.calls[0][0];
    expect(arg.data.userId).toBe("user-1");
    expect(arg.data.title).toBe("My Resume");
  });

  it("rejects update when resume is not owned by user", async () => {
    mocks.findUnique.mockResolvedValue(null);

    await expect(saveResume({ id: "resume-1", title: "x" } as unknown as ResumeValues)).rejects.toThrow("Resume not found");
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it("updates using owner-scoped where clause", async () => {
    mocks.findUnique.mockResolvedValue({ id: "resume-1", userId: "user-1", photoUrl: null });
    mocks.update.mockResolvedValue({ id: "resume-1" });

    await saveResume({ id: "resume-1", title: "Updated" } as unknown as ResumeValues);

    expect(mocks.update).toHaveBeenCalledTimes(1);
    const arg = mocks.update.mock.calls[0][0];
    expect(arg.where).toEqual({ id: "resume-1", userId: "user-1" });
  });

  it("deletes old photo when replacing photo", async () => {
    const file = new File(["img"], "photo.png", { type: "image/png" });
    mocks.findUnique.mockResolvedValue({ id: "resume-1", userId: "user-1", photoUrl: "https://blob/old.png" });
    mocks.put.mockResolvedValue({ url: "https://blob/new.png" });
    mocks.update.mockResolvedValue({ id: "resume-1" });

    await saveResume({ id: "resume-1", photo: file } as unknown as ResumeValues);

    expect(mocks.del).toHaveBeenCalledWith("https://blob/old.png");
    expect(mocks.put).toHaveBeenCalledTimes(1);
    const updateArg = mocks.update.mock.calls[0][0];
    expect(updateArg.data.photoUrl).toBe("https://blob/new.png");
  });
});
