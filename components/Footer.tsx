import Link from "next/link";

interface FooterProps {
  isSignedIn: boolean;
}

export default function Footer({ isSignedIn }: FooterProps) {
  return (
    <footer className="border-t border-[#E5DDD3] bg-[#FCF9F5]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-8 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif text-2xl text-[#1C1C1A]">Forge</p>
          <p className="mt-2 text-sm text-[#6A655F]">Build a resume that feels clear, confident, and ready to send.</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#6A655F]">
          <Link href="/about" className="transition hover:text-[#1C1C1A]">
            About
          </Link>
          {isSignedIn ? (
            <>
              <Link href="/resume" className="transition hover:text-[#1C1C1A]">
                Dashboard
              </Link>
              <Link href="/editor" className="transition hover:text-[#1C1C1A]">
                Create resume
              </Link>
            </>
          ) : (
            <>
              <Link href="/sign-in" className="transition hover:text-[#1C1C1A]">
                Sign in
              </Link>
              <Link href="/sign-up" className="transition hover:text-[#1C1C1A]">
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
