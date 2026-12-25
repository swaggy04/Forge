export default function SplitEditorPreview() {
  return (
    <div className="mt-16 overflow-hidden rounded-sm border bg-white">
      <div className="grid md:grid-cols-2">
        <div className="border-r bg-[#f6f3ef] p-8">
          <p className="mb-6 text-xs uppercase tracking-widest text-neutral-500">Editor</p>

          <div className="space-y-5">
            <div>
              <label className="text-xs text-neutral-500">Full name</label>
              <div className="mt-2 border bg-white p-3 text-sm text-[#1C1C1A]">Alex Morgan</div>
            </div>

            <div>
              <label className="text-xs text-neutral-500">Professional summary</label>
              <div className="mt-2 h-24 border bg-white p-4 text-sm leading-6 text-neutral-500">
                Full-stack developer focused on building clean, reliable web products...
              </div>
            </div>

            <div>
              <label className="text-xs text-neutral-500">Skills</label>
              <div className="mt-2 border bg-white p-3 text-sm text-neutral-500">Next.js, TypeScript, Prisma</div>
            </div>
          </div>
        </div>

        <div className="p-10">
          <div className="border-b pb-6 text-center">
            <h3 className="font-serif text-3xl text-[#1C1C1A]">Alex Morgan</h3>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-neutral-500">Full-Stack Developer</p>
          </div>

          <div className="mt-8">
            <h4 className="mb-4 font-serif text-xl text-[#1C1C1A]">Experience</h4>
            <p className="font-semibold text-[#1C1C1A]">Software Engineer</p>
            <p className="text-sm text-neutral-500">2023 - Present</p>
            <p className="mt-3 text-sm leading-6 text-neutral-600">
              Built and shipped user-facing features with a focus on performance, clarity, and maintainable code.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
