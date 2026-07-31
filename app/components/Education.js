import AnimatedSection from "./AnimatedSection";
import { Landmark, BookOpen, MapPin } from "lucide-react";

const education = [
  {
    id: "gce",
    school: "Goa College of Engineering",
    degree: "Bachelor of Engineering in Information Technology",
    score: "8.97 CGPA",
    period: "Oct 2022 – 2026",
    location: "Goa, IN",
    emoji: <Landmark size={32} strokeWidth={1.5} />,
  },
  {
    id: "rosary",
    school: "Rosary Higher Secondary School",
    degree: "XII (NCERT) — PCM",
    score: "81%",
    period: "Jun 2020 – Jul 2022",
    location: "Goa, IN",
    emoji: <BookOpen size={32} strokeWidth={1.5} />,
  },
];

export default function Education() {
  return (
    <section id="education" className="bg-white">
      <div className="mx-auto max-w-[1100px] px-6 py-24 max-[768px]:px-5 max-[768px]:py-[72px]">
        <AnimatedSection>
          <h2 className="relative mb-2 inline-block text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[#222222] after:mt-[10px] after:block after:h-[3px] after:w-12 after:rounded-[2px] after:bg-[#7B7B7B] after:content-['']">
            Education
          </h2>
          <p className="mb-12 mt-1.5 text-[1rem] text-[#7B7B7B]">
            My academic background
          </p>

          <div className="grid gap-5 md:grid-cols-2 max-[640px]:grid-cols-1">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="rounded-[16px] border border-[#E0E0E0] bg-white px-7 py-[26px]"
              >
                <div className="mb-[14px] text-[2rem]" aria-hidden="true">
                  {edu.emoji}
                </div>
                <h3 className="text-[1rem] font-bold text-[#222222]">
                  {edu.school}
                </h3>
                <p className="mt-1.5 text-[0.88rem] leading-[1.5] text-[#3a3a3a]">
                  {edu.degree}
                </p>

                <div className="mt-3.5 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center rounded-[6px] border border-[#D4D4D4] bg-[#F0F0F0] px-[10px] py-1 text-[0.8rem] font-bold text-[#222222]">
                    {edu.score}
                  </span>
                  <span className="text-[0.78rem] text-[#7B7B7B]">
                    {edu.period}
                  </span>
                  <span
                    className="inline-flex items-center gap-[6px] rounded-[6px] border border-[#D4D4D4] bg-[#F0F0F0] px-[9px] py-[3px] text-[0.72rem] font-medium text-[#3a3a3a] transition-colors hover:bg-[#E8E8E8]"
                  >
                    <MapPin size={12} strokeWidth={2} /> {edu.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
