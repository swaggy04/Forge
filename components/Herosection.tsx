import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import ResumePreview from "./ResumePreview";

interface HerosectionProps {
  isSignedIn: boolean;
}

export default function Herosection({ isSignedIn }: HerosectionProps) {
  return (
    <section className="py-24">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-neutral-500">
            <Sparkles size={14} />
            <span>The new standard for modern resumes</span>
          </div>

          <h1 className="mt-8 font-serif text-6xl leading-none text-[#1C1C1A]">
            Your career,
            <br />
            <span className="font-normal italic">beautifully documented.</span>
          </h1>

          <p className="mt-8 max-w-md text-lg leading-8 text-neutral-600">
            Forge helps you turn your experience into a clean, ATS-friendly resume with real-time preview and
            AI-powered writing assistance.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            {isSignedIn ? (
              <>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 bg-[#1C1C1A] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#33312E]"
                >
                  Go to Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/editor"
                  className="inline-flex items-center border border-[#D8CEC2] bg-white px-6 py-3 text-sm font-medium text-[#1C1C1A] transition hover:bg-[#F7F3EE]"
                >
                  Create New Resume
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/sign-up"
                  className="inline-flex items-center gap-2 bg-[#1C1C1A] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#33312E]"
                >
                  Build Your Resume
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/sign-in"
                  className="inline-flex items-center border border-[#D8CEC2] bg-white px-6 py-3 text-sm font-medium text-[#1C1C1A] transition hover:bg-[#F7F3EE]"
                >
                  Sign In
                </Link>
              </>
            )}
          </div>

          <p className="mt-5 text-sm text-[#8A837B]">
            {isSignedIn
              ? "Welcome back — pick up where you left off or start a fresh resume."
              : "Free to start. No cluttered templates, no formatting headaches."}
          </p>
        </div>

        <ResumePreview />
      </div>
    </section>
  );
}