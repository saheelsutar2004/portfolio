import AnimatedSection from "./AnimatedSection";
import { Trophy, Rocket } from "lucide-react";

const achievements = [
  {
    icon: <Trophy size={28} strokeWidth={1.5} />,
    title: "Goa Police Hackathon 2025",
    label: "Winner",
  },
  {
    icon: <Rocket size={28} strokeWidth={1.5} />,
    title: "HackIndia 2025",
    label: "Round 2 Qualified — State Level",
  },
];

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="mx-auto max-w-275 px-6 py-24 max-[768px]:px-5 max-[768px]:py-18">
        <AnimatedSection>
          <h2 className="relative mb-2 inline-block text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[#222222] after:mt-2.5 after:block after:h-0.75 after:w-12 after:rounded-xs after:bg-[#7B7B7B] after:content-['']">
            Achievements
          </h2>
          <p className="mb-12 mt-1.5 text-[1rem] text-[#7B7B7B]">
            Milestones I&apos;m proud of
          </p>

          <div className="flex flex-wrap gap-4">
            {achievements.map((a) => (
              <div
                key={a.title}
                className="flex items-center gap-3 rounded-xl border border-[#E0E0E0] bg-white px-5.5 py-4 text-[0.92rem] font-semibold text-[#222222] transition-all duration-200 hover:-translate-y-0.75 hover:shadow-[0_8px_24px_rgba(0,0,0,0.07)]"
              >
                <span className="text-[1.4rem]" aria-hidden="true">
                  {a.icon}
                </span>
                <div>
                  <div className="text-[0.95rem] font-bold text-[#222222]">
                    {a.title}
                  </div>
                  <div className="mt-0.5 text-[0.78rem] text-[#7B7B7B]">
                    {a.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
