const steps = [
  {
    number: "01",
    title: "Add your details",
    description:
      "Fill in your experience, education, projects, skills, and links with a simple step-by-step editor.",
  },
  {
    number: "02",
    title: "Refine in real time",
    description:
      "Preview every update instantly and use AI to polish summaries, bullets, and project descriptions.",
  },
  {
    number: "03",
    title: "Export and apply",
    description:
      "Download a clean, ATS-friendly PDF and tailor it for the next role.",
  },
];

export default function Process() {
  return (
    <section className="border-t py-24">
      <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">How it works</p>
      <h2 className="mb-16 mt-5 font-serif text-5xl text-[#1C1C1A]">From draft to application</h2>

      <div className="grid md:grid-cols-3 gap-12">
        {steps.map((step) => (
          <div key={step.number}>
            <span className="text-sm text-neutral-400">
              {step.number}
            </span>

            <h3 className="font-serif text-3xl mt-3">
              {step.title}
            </h3>

            <p className="mt-4 text-neutral-600">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}