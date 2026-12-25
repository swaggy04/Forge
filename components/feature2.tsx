import Link from "next/link";

interface FeaturetwoProps {
  isSignedIn: boolean;
}

export default function Featuretwo({ isSignedIn }: FeaturetwoProps) {
  return (
    <section className="border-t border-neutral-200 py-24">
      <div className="grid items-center gap-20 lg:grid-cols-2">
        <div className="max-w-md">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neutral-500">
            AI-powered drafting
          </div>

          <h2 className="mt-6 font-serif text-4xl leading-tight text-neutral-900 md:text-5xl">
            Write faster with AI
          </h2>

          <p className="mt-6 leading-8 text-neutral-600">
            Stuck on wording? Generate a strong summary, sharpen work experience bullets, or draft project
            descriptions — then edit them to sound like you.
          </p>

          <Link
            href={isSignedIn ? "/editor" : "/sign-up"}
            className="mt-8 inline-flex bg-black px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
          >
            {isSignedIn ? "Open Editor" : "Try Forge for free"}
          </Link>

          <p className="mt-4 text-sm text-neutral-500">
            {isSignedIn ? "AI tools are available inside the editor." : "Create a free account to use the AI writing assistant."}
          </p>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="w-[320px] border border-neutral-200 bg-[#faf8f5] p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-black">
                <div className="h-2 w-2 rounded-full bg-white" />
              </div>
              <div className="h-2 w-20 rounded-full bg-neutral-300" />
            </div>

            <div className="mt-8 space-y-3">
              <div className="h-2 w-full rounded-full bg-neutral-200" />
              <div className="h-2 w-full rounded-full bg-neutral-200" />
              <div className="h-2 w-4/5 rounded-full bg-neutral-200" />
              <div className="h-2 w-2/3 rounded-full bg-neutral-200" />
            </div>

            <div className="mt-8 flex justify-end">
              <div className="rounded-md bg-black px-3 py-1 text-[10px] uppercase tracking-wide text-white">
                AI suggested
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
