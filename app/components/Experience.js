import AnimatedSection from "./AnimatedSection";

export default function Experience() {
  return (
    <section id="experience" className="bg-white">
      <div className="mx-auto max-w-[1100px] px-6 py-24 max-[768px]:px-5 max-[768px]:py-[72px]">
        <AnimatedSection>
          <h2 className="relative mb-2 inline-block text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[#222222] after:mt-[10px] after:block after:h-[3px] after:w-12 after:rounded-[2px] after:bg-[#7B7B7B] after:content-['']">
            Experience
          </h2>
          <p className="mb-12 mt-1.5 text-[1rem] text-[#7B7B7B]">
            Where I&apos;ve contributed professionally
          </p>

          <div className="rounded-[16px] border border-[#E0E0E0] bg-white p-8">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-[1.15rem] font-bold text-[#222222]">
                  Software Developer Intern
                </h3>
                <p className="mt-[3px] text-[0.95rem] text-[#7B7B7B]">
                  SJ Innovation &nbsp;·&nbsp;
                  <span className="text-[0.85rem] text-[#ABABAB]">
                    Remote / Goa, IN
                  </span>
                </p>
              </div>
              <span className="inline-flex items-center whitespace-nowrap rounded-[6px] border border-[#E0E0E0] bg-[#F0F0F0] px-3 py-[5px] text-[0.8rem] font-medium text-[#7B7B7B]">
                Jul 2025 – Sep 2025
              </span>
            </div>

            <div className="mb-5 flex flex-wrap gap-2">
              {["PulseSync", "ComplySync", "AI Integration", "Analytics", "OKR Modules"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-[6px] rounded-[6px] border border-[#D4D4D4] bg-[#F0F0F0] px-3 py-[5px] text-[0.78rem] font-medium text-[#3a3a3a] transition-colors hover:bg-[#E8E8E8]"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            <ul className="list-disc pl-[18px]">
              <li className="mb-2.5 text-[0.9rem] leading-[1.7] text-[#4a4a4a]">
                Worked on <strong>PulseSync</strong>, an AI-powered survey and
                feedback system with real-time analytics and automated question
                generation.
              </li>
              <li className="mb-2.5 text-[0.9rem] leading-[1.7] text-[#4a4a4a]">
                Enhanced <strong>ComplySync</strong>, a compliance testing platform
                and OKR module by integrating AI-based assessments, progress
                tracking, dashboards with heatmaps, and analytics for
                organizational goal alignment.
              </li>
            </ul>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
