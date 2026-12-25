import { Prisma } from "@prisma/client";
import type { Dispatch, SetStateAction } from "react";
import { ResumeValues } from "./validation";

export interface EditorFormProps {
    resumeData: ResumeValues
    setResumeData: Dispatch<SetStateAction<ResumeValues>>;

}
export const resumeDataInclude = {
  workExperiences: true,
  educations: true,
  projects: true,
  skills: {
    orderBy: { order: "asc" },
  },
} satisfies Prisma.ResumeInclude;

export type ResumeServerData = Prisma.ResumeGetPayload<{
  include: typeof resumeDataInclude;
}>;