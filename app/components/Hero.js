import Image from "next/image";
import AnimatedSection from "./AnimatedSection";
import ScrambleText from "./ScrambleText";
import { Trophy, Bot, Zap, GraduationCap } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-x-hidden overflow-y-visible bg-[linear-gradient(160deg,#F8F8F8_0%,#F0F0F0_60%,#EBEBEB_100%)] px-6 max-[768px]:px-5 max-[768px]:pb-24"
    >
      <div
        className="pointer-events-none absolute -right-15 top-1/2 h-105 w-105 -translate-y-1/2 rounded-full bg-[linear-gradient(135deg,#EFEFEF_0%,#D4D4D4_100%)] opacity-[0.35] max-[768px]:hidden"
        aria-hidden="true"
      />

      <div className="mx-auto grid w-full max-w-275 max-[900px]:gap-8 gap-16 md:grid-cols-[1fr_auto] max-[900px]:grid-cols-1 max-[900px]:text-center">
        <AnimatedSection>
          <p className="mb-4 text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-[#7B7B7B]">
            <ScrambleText text="Software Developer & AI Enthusiast" delay={200} speed={30} />
          </p>

          <h1 className="text-[clamp(2.8rem,7vw,5rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#222222]">
            Hi, I&apos;m{" "}
            <span className="text-[#222222]">
              <ScrambleText text="Saheel" delay={800} speed={40} />
              <br />
              <ScrambleText text="Sutar" delay={1200} speed={40} />
            </span>
            <span className="text-[#7B7B7B]">.</span>
          </h1>

          <p className="mt-5 max-w-140 text-[clamp(1rem,2.5vw,1.2rem)] leading-[1.7] text-[#7B7B7B] max-[900px]:mx-auto">
            Building full-stack applications, automating workflows, and
            integrating AI solutions. Currently exploring the frontier of{" "}
            <strong className="text-[#222222]">AI agents</strong>.
          </p>

          <div className="mt-10 flex flex-wrap gap-3.5 max-[900px]:justify-center">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#222222] bg-[#222222] px-7 py-3 text-[0.9rem] font-semibold text-white transition-[background,color,transform,opacity] duration-200 hover:-translate-y-px hover:bg-[#3a3a3a] hover:opacity-100"
              id="hero-view-projects"
            >
              View Projects
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/saheel-sutar-76214a24a/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#222222] bg-transparent px-7 py-3 text-[0.9rem] font-semibold text-[#222222] transition-[background,color,transform,opacity] duration-200 hover:-translate-y-px hover:bg-[#222222] hover:text-white hover:opacity-100"
              id="hero-linkedin"
            >
              Let&apos;s Connect
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5 max-[900px]:justify-center max-[420px]:gap-2">
            {[
              { icon: <Zap size={14} strokeWidth={2.5} />, text: "MERN Stack Developer" },
              { icon: <Bot size={14} strokeWidth={2.5} />, text: "AI Agent Builder" },
              { icon: <Trophy size={14} strokeWidth={2.5} />, text: "Hackathon Winner" },
            ].map((pill) => (
              <span
                key={pill.text}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D4D4D4] bg-[#F0F0F0] px-3.5 py-1.75 text-[0.82rem] font-medium text-[#3a3a3a] transition-colors hover:bg-[#E8E8E8] max-[420px]:px-3 max-[420px]:py-1 max-[420px]:text-[0.74rem]"
              >
                <span className="shrink-0 leading-none">{pill.icon}</span>
                {pill.text}
              </span>
            ))}
          </div>
        </AnimatedSection>

        <div className="relative h-85 w-85 max-[900px]:mt-20 shrink-0 max-[900px]:order-first max-[900px]:mx-auto max-[900px]:h-55 max-[900px]:w-55" aria-hidden="false">
          <div className="pointer-events-none absolute -inset-2 rounded-full border-2 border-dashed border-[#D4D4D4] animate-[spin_18s_linear_infinite]" aria-hidden="true" />
          <Image
            src="/profile.png"
            alt="Saheel Sutar — Software Developer"
            width={340}
            height={340}
            priority
            className="block h-full w-full rounded-full border-4 border-white object-cover object-top shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
          />
        </div>
      </div>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 max-[768px]:hidden" aria-hidden="true">
        <div className="flex mt-8 animate-[bounce_2s_infinite] flex-col items-center gap-2 text-[0.75rem] uppercase tracking-[0.08em] text-[#ABABAB]">
          <span>Scroll</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
    </section>
  );
}
