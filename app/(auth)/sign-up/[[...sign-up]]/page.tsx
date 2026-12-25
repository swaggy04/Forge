import { SignUp } from "@clerk/nextjs";
import Link from "next/link";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#FCF9F5] px-4 py-16">
      <div className="mx-auto flex max-w-5xl flex-col items-center">
        <Link href="/" className="font-serif text-3xl text-[#1C1C1A]">
          Forge
        </Link>
        <p className="mt-3 text-sm text-[#6A655F]">Create your account and start building a polished resume.</p>
        <div className="mt-10">
          <SignUp />
        </div>
      </div>
    </main>
  );
}
