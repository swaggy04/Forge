import {
  LayoutTemplate,
  FileCheck,
  Eye,
} from "lucide-react";

const features = [
  {
    icon: LayoutTemplate,
    title: "One great template",
    description:
      "No endless theme picker. Start with a clean, professional layout that keeps the focus on your experience.",
  },
  {
    icon: FileCheck,
    title: "ATS-friendly structure",
    description:
      "Clear sections and simple formatting make your resume easy to scan for recruiters and applicant tracking systems.",
  },
  {
    icon: Eye,
    title: "Real-time preview",
    description:
      "See every change instantly as you write, so what you edit is exactly what you export.",
  },
];

export default function Features() {
  return (
    <section className="border-t py-24">
      <div className="text-center mb-16">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Why Forge</p>
        <h2 className="mt-5 font-serif text-4xl md:text-5xl text-[#1C1C1A]">
          Everything you need.
          <br />
          Nothing you don&apos;t.
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {features.map((feature) => (
          <div key={feature.title}>
            <feature.icon size={22} />

            <h3 className="mt-5 font-serif text-3xl">
              {feature.title}
            </h3>

            <p className="mt-4 text-neutral-600 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}