
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import ResumeEditor from "./resumeeditor/ResumeEditor";
import { prisma } from "@/lib/prisma";
import { resumeDataInclude } from "@/lib/types";

interface PageProps {
  searchParams: Promise<{ resumeId?: string }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { resumeId } = await searchParams;
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }
    const resumeToEdit = resumeId
    ? await prisma.resume.findUnique({
        where:{id:resumeId,userId},
        include:resumeDataInclude
    })
    :null

    return <ResumeEditor resumeToEdit={resumeToEdit} />
}