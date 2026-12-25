import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  auth: vi.fn(),
  findUnique: vi.fn(),
  delete: vi.fn(),
  del: vi.fn(),
  revalidatePath: vi.fn(),
}));

vi.mock("@clerk/nextjs/server", () => ({
  auth: mocks.auth,
}));

vi.mock("@vercel/blob", () => ({
  del: mocks.del,
}));

vi.mock("next/cache", () => ({
  revalidatePath: mocks.revalidatePath,
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    resume: {
      findUnique: mocks.findUnique,
      delete: mocks.delete,
    },
  },
}));

import { deleteResume } from "@/app/(main)/resume/actions";

describe("deleteResume", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.auth.mockResolvedValue({ userId: "user-1" });
  });

  it("rejects unauthenticated users", async () => {
    mocks.auth.mockResolvedValue({ userId: null });
    await expect(deleteResume("r1")).rejects.toThrow("User is not authenticated");
  });

  it("rejects deleting a resume not owned by the user", async () => {
    mocks.findUnique.mockResolvedValue(null);
    await expect(deleteResume("r1")).rejects.toThrow("Resume not found");
    expect(mocks.delete).not.toHaveBeenCalled();
  });

  it("deletes owned resume, removes photo, and revalidates /resume", async () => {
    mocks.findUnique.mockResolvedValue({ id: "r1", userId: "user-1", photoUrl: "https://blob/photo.png" });
    mocks.delete.mockResolvedValue({});

    await deleteResume("r1");

    expect(mocks.del).toHaveBeenCalledWith("https://blob/photo.png");
    expect(mocks.delete).toHaveBeenCalledWith({ where: { id: "r1", userId: "user-1" } });
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/resume");
  });
});
