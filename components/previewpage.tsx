"use client";

import { useEffect, useMemo, useRef } from "react";
import type { ReactNode } from "react";
import { formatDate } from "date-fns";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { cn, formatResumeYear } from "@/lib/utils";
import { ResumeValues } from "@/lib/validation";
import useDimensions from "@/hooks/usedimension";

/////////printing feat/////////

const A4_WIDTH = 794;

interface PreviewPageProps {
  resumeData: ResumeValues;
  classname?: string;
  contentRef?: React.Ref<HTMLDivElement>;
  disableZoom?: boolean;
}

function formatResumeDate(date?: string) {
  if (!date) return "";

  const parsed = new Date(date);

  if (isNaN(parsed.getTime())) return "";

  return formatDate(parsed, "MM/yyyy");
}

export default function PreviewPage({ resumeData, classname, contentRef, disableZoom = false }: PreviewPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { width } = useDimensions(containerRef);

  const zoom = disableZoom ? 1 : width ? Math.min(width / A4_WIDTH, 1) : 1;

  return (
    <div ref={containerRef} className={cn("bg-white text-black h-fit w-full aspect-[210/297]", classname)}>
      <div
        ref={contentRef}
        id="resumePreviewContent"
        className="space-y-4 p-5 bg-white text-black print:p-4"
        style={{
          zoom,
        }}
      >
        <PersonelInfoHeader resumeData={resumeData} />

        <SummarySection resumeData={resumeData} />

        <WorkExpSection resumeData={resumeData} />

        <EducationSection resumeData={resumeData} />

        <ProjectSection resumeData={resumeData} />

        <SkillSection resumeData={resumeData} />
      </div>
    </div>
  );
}

interface ResumeSectionProp {
  resumeData: ResumeValues;
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.2-3.1-.12-.3-.52-1.5.11-3.13 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.63.23 2.83.11 3.13.75.81 1.2 1.84 1.2 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function formatLinkLabel(url: string) {
  return url
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/\/+$/, "");
}

interface HeaderContact {
  key: string;
  icon: ReactNode;
  label: string;
  href?: string;
  underline?: boolean;
}

function PersonelInfoHeader({ resumeData }: ResumeSectionProp) {
  const {
    photo,
    jobTitle,
    firstName,
    lastName,
    city,
    country,
    phone,
    email,
    linkedin,
    github,
    website,
  } = resumeData;

  const photoSrc = useMemo(() => {
    if (typeof photo === "string") return photo;
    if (photo instanceof File) return URL.createObjectURL(photo);
    return "";
  }, [photo]);

  useEffect(() => {
    return () => {
      if (photoSrc && photoSrc.startsWith("blob:")) {
        URL.revokeObjectURL(photoSrc);
      }
    };
  }, [photoSrc]);

  const iconClass = "size-3.5 shrink-0";
  const contacts: HeaderContact[] = [];
  const location = [city, country].filter(Boolean).join(", ");

  if (location) {
    contacts.push({ key: "location", icon: <MapPin className={iconClass} />, label: location });
  }
  if (phone) {
    contacts.push({
      key: "phone",
      icon: <Phone className={iconClass} />,
      label: phone,
      href: `tel:${phone.replace(/[^\d+]/g, "")}`,
    });
  }
  if (email) {
    contacts.push({ key: "email", icon: <Mail className={iconClass} />, label: email, href: `mailto:${email}` });
  }
  if (linkedin) {
    contacts.push({
      key: "linkedin",
      icon: <LinkedInIcon className={iconClass} />,
      label: formatLinkLabel(linkedin),
      href: linkedin,
      underline: true,
    });
  }
  if (github) {
    contacts.push({
      key: "github",
      icon: <GitHubIcon className={iconClass} />,
      label: formatLinkLabel(github),
      href: github,
      underline: true,
    });
  }
  if (website) {
    contacts.push({
      key: "website",
      icon: <Globe className={iconClass} />,
      label: formatLinkLabel(website),
      href: website,
      underline: true,
    });
  }

  const hasPhoto = Boolean(photoSrc);
  const fullName = [firstName, lastName].filter(Boolean).join(" ");

  return (
    <header
      className={cn(
        "text-slate-900",
        hasPhoto ? "flex items-start gap-5" : "flex flex-col items-center text-center",
      )}
    >
      {photoSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photoSrc} width={88} height={88} alt="Profile" className="aspect-square shrink-0 object-cover" />
      )}

      <div className={cn("min-w-0", hasPhoto ? "flex-1 space-y-2" : "w-full space-y-2")}>
        <div className="space-y-1">
          {fullName && (
            <h1 className="text-[30px] font-medium uppercase leading-tight tracking-[0.04em]">{fullName}</h1>
          )}
          {jobTitle && <p className="text-[15px] leading-snug text-slate-800">{jobTitle}</p>}
        </div>

        {contacts.length > 0 && (
          <div
            className={cn(
              "flex flex-wrap gap-x-4 gap-y-1 text-[11px] leading-4 text-slate-800",
              !hasPhoto && "justify-center",
            )}
          >
            {contacts.map((item) => {
              const content = (
                <>
                  {item.icon}
                  <span className={cn(item.underline && "underline underline-offset-2")}>{item.label}</span>
                </>
              );

              return item.href ? (
                <a
                  key={item.key}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="inline-flex max-w-full items-center gap-1.5 break-all text-inherit no-underline hover:text-black"
                >
                  {content}
                </a>
              ) : (
                <span key={item.key} className="inline-flex max-w-full items-center gap-1.5">
                  {content}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}

function SummarySection({ resumeData }: ResumeSectionProp) {
  const { summary } = resumeData;

  if (!summary) return null;

  return (
    <>
      <hr className="border border-slate-300" />

      <div className="space-y-1.5">
        <p className="text-lg font-semibold">Professional Profile</p>

        <div className="whitespace-pre-line text-sm">{summary}</div>
      </div>
    </>
  );
}

function WorkExpSection({ resumeData }: ResumeSectionProp) {
  const { workexp } = resumeData;

  const workExpNotEmpty = workexp?.filter((exp) => Object.values(exp).filter(Boolean).length > 0);

  if (!workExpNotEmpty?.length) return null;

  return (
    <>
      <hr className="border border-r-slate-300" />

      <div className="space-y-1.5">
        <p className="text-lg font-semibold">Work Experience</p>

        {workExpNotEmpty.map((exp, index) => (
          <div key={index} className="break-inside-avoid space-y-1">
            <div className="flex items-center justify-between text-sm font-semibold">
              <span>{exp.position}</span>

              {exp.startDate && (
                <span>
                  {formatResumeDate(exp.startDate)}
                  {" - "}
                  {exp.endDate ? formatResumeDate(exp.endDate) : "Present"}
                </span>
              )}
            </div>

            <p className="text-xs font-semibold">{exp.company}</p>

            <div className="whitespace-pre-line text-[11px]">{exp.description}</div>
          </div>
        ))}
      </div>
    </>
  );
}

function EducationSection({ resumeData }: ResumeSectionProp) {
  const { educations } = resumeData;

  const educationNotEmpty = educations?.filter((edu) => Object.values(edu).filter(Boolean).length > 0);

  if (!educationNotEmpty?.length) return null;

  return (
    <>
      <hr className="border border-slate-300" />

      <div className="space-y-2">
        <p className="text-lg font-semibold">Education</p>

        {educationNotEmpty.map((edu, index) => {
          const startYear = formatResumeYear(edu.startDate);
          const endYear = formatResumeYear(edu.endDate);
          const location = [edu.city, edu.state].filter(Boolean).join(", ");

          return (
            <div key={index} className="break-inside-avoid space-y-0.5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold">{edu.degree || "Degree"}</p>
                  {edu.school && <p className="text-xs text-slate-700">{edu.school}</p>}
                </div>

                {(startYear || endYear || location) && (
                  <div className="shrink-0 text-right text-[11px] leading-4 text-slate-600">
                    {(startYear || endYear) && (
                      <p>
                        {startYear || ""}
                        {startYear && " - "}
                        {endYear || "Present"}
                      </p>
                    )}
                    {location && <p>{location}</p>}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function ProjectSection({ resumeData }: ResumeSectionProp) {
  const { projects } = resumeData;

  const projectNotEmpty = projects?.filter((project) => Object.values(project).filter(Boolean).length > 0);

  if (!projectNotEmpty?.length) return null;

  return (
    <>
      <hr className="border border-slate-300" />

      <div className="space-y-1.5">
        <h2 className="text-lg font-semibold">Projects</h2>

        {projectNotEmpty.map((project, index) => (
          <div key={index} className="break-inside-avoid space-y-1.5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">{project.title}</h3>

              <div className="flex gap-1 text-[10px]">
                {project.githubUrl && <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700">GitHub</span>}

                {project.liveUrl && <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700">Live Demo</span>}
              </div>
            </div>

            {project.technologies && (
              <p className="text-[10px] text-slate-600">
                {project.technologies
                  .split(",")
                  .map((tech) => tech.trim())
                  .filter(Boolean)
                  .join(", ")}
              </p>
            )}

            {project.description && <p className="whitespace-pre-line text-[11px] leading-5">{project.description}</p>}
          </div>
        ))}
      </div>
    </>
  );
}

function SkillSection({ resumeData }: ResumeSectionProp) {
  const { skills } = resumeData;

  if (!skills?.length) return null;

  const groupedSkills = skills.reduce(
    (acc, skill) => {
      if (!skill.name) return acc;

      const category = skill.category;

      if (!acc[category]) {
        acc[category] = [];
      }

      acc[category].push(skill.name);

      return acc;
    },
    {} as Record<string, string[]>,
  );

  const categoryLabels: Record<string, string> = {
    LANGUAGE: "Languages",
    FRONTEND: "Frontend",
    BACKEND: "Backend",
    DATABASE: "Databases",
    TOOL: "Tools",
    CLOUD: "Cloud",
    DEVOPS: "DevOps",
    MOBILE: "Mobile",
    AI: "AI",
    CONCEPT: "Concepts",
    OTHER: "Other",
  };

  return (
    <>
      <hr className="border border-gray-300" />

      <section className="space-y-1.5 break-inside-avoid">
        <h2 className="text-[18px] font-bold uppercase tracking-wide">Skills</h2>

        <div className="space-y-1 text-[11px] leading-4">
          {Object.entries(groupedSkills).map(([category, list]) => (
            <div key={category} className="flex gap-1">
              <span className="shrink-0 font-bold">{categoryLabels[category]}:</span>
              <span>{list.join(", ")}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
