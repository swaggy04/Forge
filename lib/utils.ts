import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResumeServerData } from "./types";
import { ResumeValues } from "./validation";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatResumeYear(value?: string) {
  if (!value) return undefined;

  const parsed = new Date(value);

  if (isNaN(parsed.getTime())) return undefined;

  return String(parsed.getUTCFullYear());
}

export function parseResumeYear(year?: string) {
  if (!year) return undefined;

  const match = /^(\d{4})$/.exec(year.trim());

  if (!match) return undefined;

  return new Date(Date.UTC(Number(match[1]), 0, 1));
}

export function fileReplacer(key: unknown, value: unknown) {
  return value instanceof File
    ? {
        name: value.name,
        size: value.size,
        type: value.type,
        lastModified: value.lastModified,
      }
    : value;
}
export function mapToResumeValues(data: ResumeServerData): ResumeValues {
  return {
    id: data.id,

    title: data.title || undefined,
    description: data.description || undefined,

    photo: data.photoUrl || undefined,

    firstName: data.firstName || undefined,
    lastName: data.lastName || undefined,
    jobTitle: data.jobTitle || undefined,

    city: data.city || undefined,
    country: data.country || undefined,

    phone: data.phone || undefined,
    email: data.email || undefined,
    linkedin: data.linkedin || undefined,
    github: data.github || undefined,
    website: data.website || undefined,

    workexp: data.workExperiences.map((exp) => ({
      position: exp.position || undefined,
      company: exp.company || undefined,

      startDate: exp.startDate?.toISOString().split("T")[0],
      endDate: exp.endDate?.toISOString().split("T")[0],

      description: exp.description || undefined,
    })),

    educations: data.educations.map((edu) => ({
      degree: edu.degree || undefined,
      school: edu.school || undefined,
      city: edu.city || undefined,
      state: edu.state || undefined,

      startDate: formatResumeYear(edu.startDate?.toISOString()),
      endDate: formatResumeYear(edu.endDate?.toISOString()),
    })),

    skills: data.skills.map((skill) => ({
      name: skill.name ?? "",
      category: skill.category,
    })),
    
    summary: data.summary || undefined,
    projects: data.projects.map((project) => ({
      title: project.title || undefined,
      technologies: project.technologies || undefined,
      description: project.description || undefined,
      githubUrl: project.githubUrl || undefined,
      liveUrl: project.liveUrl || undefined,
    })),
  };
}
