"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"
import { del } from "@vercel/blob"
import { revalidatePath } from "next/cache"

export async function deleteResume(id: string) {
    const { userId } = await auth()

    if (!userId) {
        throw new Error("User is not authenticated")
    }

    const resume = await prisma.resume.findUnique({
        where: {
            id,
            userId
        }
    })

    if (!resume) {
        throw new Error("Resume not found")
    }

    await prisma.resume.delete({
        where: {
            id,
            userId
        }
    })

    if (resume.photoUrl) {
        try {
            await del(resume.photoUrl)
        } catch {
            // Best-effort cleanup; DB record is already deleted.
        }
    }

    revalidatePath("/resume")
}