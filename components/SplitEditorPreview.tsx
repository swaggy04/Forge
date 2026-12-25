export default function SplitEditorPreview() {
  return (
    <div className="mt-16 overflow-hidden rounded-2xl border border-[#DDD4CA] bg-white shadow-[0_20px_70px_rgba(28,28,26,0.06)]">
      <div className="flex items-center justify-between border-b border-[#E7E1DA] bg-[#FCFAF7] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D8D1C8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D8D1C8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D8D1C8]" />
        </div>
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#8A837B]">Forge Editor</p>
        <div className="rounded-full border border-[#E2DAD1] bg-white px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#6A655F]">
          Live preview
        </div>
      </div>

      <div className="grid md:grid-cols-2">
        <div className="border-b border-[#E7E1DA] bg-[#F7F4EF] p-7 md:border-b-0 md:border-r">
          <div className="mb-7 flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.24em] text-neutral-500">Write</p>
            <span className="text-[11px] text-neutral-400">Autosaved</span>
          </div>

          <div className="space-y-5">
            <div>
              <label className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">Role</label>
              <div className="mt-2 border border-[#DDD4CA] bg-white px-4 py-3 text-sm text-[#1C1C1A]">
                Product Designer
              </div>
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">Summary</label>
              <div className="mt-2 border border-[#DDD4CA] bg-white px-4 py-4 text-sm leading-7 text-neutral-600">
                Designer focused on building calm, useful digital products.
                <span className="ml-1 inline-block rounded-sm bg-[#1C1C1A] px-1.5 py-0.5 align-middle text-[10px] uppercase tracking-[0.12em] text-white">
                  AI
                </span>
              </div>
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">Experience</label>
              <div className="mt-2 space-y-2 border border-[#DDD4CA] bg-white px-4 py-4">
                <div className="h-2 w-28 rounded-full bg-neutral-200" />
                <div className="h-2 w-full rounded-full bg-neutral-100" />
                <div className="h-2 w-[88%] rounded-full bg-neutral-100" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#F2EFEB] p-7">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.24em] text-neutral-500">Preview</p>
            <p className="text-[11px] text-neutral-400">A4 / ATS-friendly</p>
          </div>

          <div className="mx-auto aspect-[210/297] w-full max-w-[420px] border border-[#D8D2CA] bg-white p-8 shadow-sm">
            <div className="border-b border-neutral-200 pb-5 text-center">
              <p className="text-[10px] uppercase tracking-[0.35em] text-neutral-400">Resume</p>
              <h3 className="mt-3 text-[28px] font-medium uppercase tracking-[0.05em] text-[#1C1C1A]">
                John Doe
              </h3>
              <p className="mt-2 text-sm text-neutral-700">Product Designer</p>
              <p className="mt-3 text-[10px] tracking-[0.04em] text-neutral-500">
                Bengaluru, India  |  john@doe.dev  |  portfolio.design
              </p>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C1C1A]">Profile</p>
                <div className="mt-2 space-y-2">
                  <div className="h-1.5 w-full rounded-full bg-neutral-200" />
                  <div className="h-1.5 w-[92%] rounded-full bg-neutral-200" />
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C1C1A]">Experience</p>
                  <span className="text-[10px] text-neutral-400">2022 — Present</span>
                </div>
                <p className="mt-3 text-[12px] font-semibold text-[#1C1C1A]">Senior Product Designer</p>
                <p className="mt-1 text-[10px] text-neutral-500">Studio North</p>
                <div className="mt-3 space-y-2">
                  <div className="h-1.5 w-full rounded-full bg-neutral-100" />
                  <div className="h-1.5 w-[95%] rounded-full bg-neutral-100" />
                  <div className="h-1.5 w-[78%] rounded-full bg-neutral-100" />
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C1C1A]">Skills</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Figma", "Design Systems", "Prototyping", "User Research"].map((skill) => (
                    <span
                      key={skill}
                      className="border border-neutral-200 px-2 py-1 text-[9px] uppercase tracking-[0.12em] text-neutral-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
