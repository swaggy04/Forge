import Link from "next/link";
import { FilePlus2 } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function EmptyState() {
  return (
    <section className="flex flex-col items-center py-24">
      <div className="aspect-[210/297] w-56 rounded-sm border border-[#DDD4CA] bg-white shadow-sm" />

      <p className="mt-10 text-xs uppercase tracking-[0.25em] text-[#8A837B]">Your workspace</p>
      <h2 className="mt-4 font-serif text-3xl text-[#1C1C1A]">No resumes yet</h2>

      <p className="mt-4 max-w-md text-center leading-7 text-[#6A655F]">
        Create your first resume to start building a polished, ATS-friendly application.
      </p>

      <Button asChild className="mt-8 bg-[#1C1C1A] hover:bg-[#33312E]">
        <Link href="/editor">
          <FilePlus2 className="mr-2 h-4 w-4" />
          Create your first resume
        </Link>
      </Button>
    </section>
  );
}
