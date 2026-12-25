import { FileText, LayoutTemplate, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Built for clarity",
    description:
      "Clean structure and readable typography help recruiters scan your experience quickly without visual noise.",
  },
  {
    icon: LayoutTemplate,
    title: "Thoughtfully designed",
    description:
      "One focused layout, sensible defaults, and polished spacing so your resume looks professional without endless tweaking.",
  },
  {
    icon: ShieldCheck,
    title: "ATS-friendly",
    description:
      "Simple, parseable sections and consistent formatting make your resume easy for both humans and applicant tracking systems to read.",
  },
];

export default function AboutSection() {
  return (
    <section className="border-t border-[#E5DDD3] py-28">
      <div className="mx-auto max-w-6xl px-8">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#8A837B]">About Forge</p>

          <h2 className="mt-6 font-serif text-5xl leading-tight text-[#1C1C1A]">
            A resume builder designed
            <span className="italic font-normal"> with purpose.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-[#6A655F]">
            Forge was built for people who want a strong resume without fighting a design tool. Focus on your
            story, keep the layout clean, and export a resume that feels confident, modern, and easy to read.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="p-8">
              <feature.icon className="mb-6 h-10 w-10 text-[#1C1C1A]" strokeWidth={1.5} />
              <h3 className="font-serif text-2xl text-[#1C1C1A]">{feature.title}</h3>
              <p className="mt-4 leading-7 text-[#6A655F]">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
