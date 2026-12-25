import { auth } from "@clerk/nextjs/server";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/app/(main)/resume/navbar";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

export default async function AboutPage() {
  const { userId } = await auth();
  const isSignedIn = Boolean(userId);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4">
        <AboutSection />

        <section className="border-t border-[#E5DDD3] py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-[#8A837B]">
              {isSignedIn ? "Your workspace is ready" : "Made for focused job applications"}
            </p>
            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#1C1C1A] md:text-5xl">
              {isSignedIn ? "Pick up where you left off." : "Simple to start. Easy to finish."}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#6A655F]">
              {isSignedIn
                ? "Go to your dashboard to manage resumes, or open the editor to create a new version tailored to the role you want."
                : "Create an account, add your details, and export a polished resume without getting lost in settings."}
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href={isSignedIn ? "/resume" : "/sign-up"}
                className="inline-flex items-center justify-center bg-[#1C1C1A] px-8 py-3 text-sm font-medium text-white transition hover:bg-[#33312E]"
              >
                {isSignedIn ? "Go to Dashboard" : "Create Free Account"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href={isSignedIn ? "/editor" : "/sign-in"}
                className="inline-flex items-center justify-center border border-[#D8CEC2] bg-white px-8 py-3 text-sm font-medium text-[#1C1C1A] transition hover:bg-[#F7F3EE]"
              >
                {isSignedIn ? "Create New Resume" : "Sign In"}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer isSignedIn={isSignedIn} />
    </>
  );
}
