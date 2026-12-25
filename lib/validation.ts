import { z } from "zod";

export const optionalString = z.string().trim().max(2000).optional().or(z.literal(""));
export const optionalShortString = z.string().trim().max(200).optional().or(z.literal(""));
export const optionalLongString = z.string().trim().max(5000).optional().or(z.literal(""));
export const optionalUrlString = z
  .string()
  .trim()
  .max(500)
  .url("Must be a valid URL")
  .optional()
  .or(z.literal(""));
export const optionalYearString = z
  .string()
  .trim()
  .regex(/^\d{4}$/, "Enter a valid 4-digit year")
  .optional()
  .or(z.literal(""));

export const generalInfoSchema = z.object({
  title: optionalShortString,
  description: optionalString,
});

export type generalInfoType = z.infer<typeof generalInfoSchema>;

export const personalInfoSchema = z.object({
  photo: z
    .instanceof(File)
    .nullable()
    .optional()
    .refine((file) => !file || file.type.startsWith("image/"), "must be an image file")
    .refine((file) => !file || file.size <= 1024 * 1024 * 4, "file must be less than 4mb"),
  firstName: optionalShortString,
  lastName: optionalShortString,
  jobTitle: optionalShortString,
  city: optionalShortString,
  country: optionalShortString,
  phone: optionalShortString,
  email: z.string().trim().max(320).email("Must be a valid email").optional().or(z.literal("")),
  linkedin: optionalUrlString,
  github: optionalUrlString,
  website: optionalUrlString,
});

export type personalInfoType = z.infer<typeof personalInfoSchema>;

export const workExperienceSchema = z.object({
  workexp: z
    .array(
      z.object({
        position: optionalShortString,
        company: optionalShortString,
        description: optionalLongString,
        startDate: optionalShortString,
        endDate: optionalShortString,
      }),
    )
    .max(50)
    .optional(),
});

export type workExperienceType = z.infer<typeof workExperienceSchema>;

export type workExperience = NonNullable<z.infer<typeof workExperienceSchema>["workexp"]>[number];

export const educationSchema = z.object({
  educations: z
    .array(
      z.object({
        degree: optionalShortString,
        school: optionalShortString,
        city: optionalShortString,
        state: optionalShortString,
        startDate: optionalYearString,
        endDate: optionalYearString,
      }),
    )
    .max(50)
    .optional(),
});

export type educationType = z.infer<typeof educationSchema>;
export const skillCategoryEnum = z.enum([
  "LANGUAGE",
  "FRONTEND",
  "BACKEND",
  "DATABASE",
  "TOOL",
  "CLOUD",
  "DEVOPS",
  "MOBILE",
  "AI",
  "CONCEPT",
  "OTHER",
]);
export const skillSchema = z.object({
  skills: z.array(
    z.object({
      name: z.string().trim().min(1, "Skill is required").max(100),
      category: skillCategoryEnum,
    })
  ).max(200).optional(),
});
export type skillType = z.infer<typeof skillSchema>;

export const summarySchema = z.object({
  summary: optionalLongString,
});

export type summaryType = z.infer<typeof summarySchema>;

export const projectSchema = z.object({
  projects: z
    .array(
      z.object({
        title: optionalShortString,
        description: optionalLongString,
        technologies: optionalString,
        githubUrl: optionalUrlString,
        liveUrl: optionalUrlString,
      }),
    )
    .optional(),
});

export type ProjectSectionType = z.infer<typeof projectSchema>;
export type Project = NonNullable<z.infer<typeof projectSchema>["projects"]>[number];

export const resumeSchema = z.object({
  ...generalInfoSchema.shape,
  ...personalInfoSchema.shape,
  ...workExperienceSchema.shape,
  ...projectSchema.shape,
  ...educationSchema.shape,
  ...skillSchema.shape,
  ...summarySchema.shape,
});

export type ResumeValues = Omit<z.infer<typeof resumeSchema>, "photo"> & {
  id?: string;
  photo?: string | File | null;
};

export const generateSummarySchema = z.object({
  jobTitle: optionalString,
  ...workExperienceSchema.shape,
  ...educationSchema.shape,
  ...skillSchema.shape,
});

export type GenerateSummaryValues = z.infer<typeof generateSummarySchema>;

export const generateWorkExpSchema = z.object({
  description: z.string().trim().min(20, "Please provide at least 20 characters").max(2000, "Description is too long"),
});

export type GenerateWorkExpValues = z.infer<typeof generateWorkExpSchema>;

export const generateProjectSecSchema = z.object({
  title: z.string().trim().min(2, "Project title is required"),
  technologies: optionalString,
});

export type GenerateProjectSecValues = z.infer<typeof generateProjectSecSchema>;

