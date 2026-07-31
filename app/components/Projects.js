"use client";

import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import { Mic, Coffee, ScanFace,Video } from "lucide-react";

function ExternalIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

const projects = [
  {
    id: "echonote",
    title: "EchoNote",
    subtitle: "AI Meeting Assistant",
    stack: "Next.js · FastAPI · LangChain · WhisperX · PyAnnote · Gemini API",
    url: "https://github.com/Saheelsutar/AI-meeting-agent",
    bullets: [
      "Developed an AI-powered meeting assistant with speaker diarization using WhisperX and PyAnnote, and automatic title generation.",
      "Integrated Gemini 1.5 Flash for context-aware transcript Q&A using a custom LangChain ReAct agent for dynamic reasoning.",
    ],
    tags: ["AI Agent", "NLP", "Diarization"],
    emoji: <Mic size={22} strokeWidth={1.5} />,
  },
  {
    id: "getmechai",
    title: "Get Me a Chai",
    subtitle: "Crowdfunding Platform",
    stack: "Next.js · MongoDB · Razorpay · OAuth",
    url: "https://github.com/Saheelsutar/Get-Me-A-Chai",
    bullets: [
      "Built a full-stack crowdfunding platform enabling creators to receive real-time fan contributions via Razorpay.",
      "Implemented secure dual authentication: OAuth (Google/GitHub) for creators and custom-based auth for fans, with MongoDB storage.",
      "Designed a modern mobile-responsive UI with Next.js 14 and Tailwind CSS.",
    ],
    tags: ["Full-Stack", "Payments", "OAuth"],
    emoji: <Coffee size={22} strokeWidth={1.5} />,
  },
  {
    id: "banana",
    title: "Banana Shelf-Life Prediction",
    subtitle: "Deep Learning System",
    stack: "Python · TensorFlow · Keras · EfficientNetB0 · Scikit-Learn",
    url: "https://github.com/Saheelsutar/Banana-Shelf-Life-Prediction-Model",
    bullets: [
      "Developed a deep learning system classifying banana ripeness into four stages using EfficientNetB0 with transfer learning — achieving 96.26% test accuracy.",
      "Implemented image preprocessing and augmentation to improve model generalization, integrated shelf-life estimation based on ripeness.",
    ],
    tags: ["Deep Learning", "Computer Vision"],
    emoji: <ScanFace size={22} strokeWidth={1.5} />,
  },
  {
  id: "semantic-highlights",
  title: "Semantic Video Generation",
  subtitle: "Vision-Language AI Pipeline",
  stack: "Python · Qwen2.5-VL · SigLIP · FFmpeg · FastAPI",
  url: "https://github.com/Saheelsutar/Semantic-Video-Highlight-Generation-using-Vision-Language-Model",
bullets: [
  "Built an AI pipeline for semantic video highlight generation using SigLIP embeddings and Qwen2.5-VL.",
  "Implemented hierarchical reasoning to select key events and generate highlight clips with FFmpeg.",
],
  tags: ["Computer Vision", "Vision-Language Model", "LLM"],
  emoji: <Video size={22} strokeWidth={1.5} />,
},
];

const marqueeProjects = [...projects, ...projects];

export default function Projects() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="projects">
      <div className="mx-auto max-w-[1100px] px-6 py-24 max-[768px]:px-5 max-[768px]:py-[72px]">
        <AnimatedSection>
          <h2 className="relative mb-2 inline-block text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[#222222] after:mt-[10px] after:block after:h-[3px] after:w-12 after:rounded-[2px] after:bg-[#7B7B7B] after:content-['']">
            Projects
          </h2>
          <p className="mb-12 mt-1.5 text-[1rem] text-[#7B7B7B]">
            Things I&apos;ve built
          </p>

          <div className="overflow-hidden rounded-[20px] project-mask">
            <div
              className={`marquee flex w-max animate-[marquee_34s_linear_infinite] gap-6 pr-6 will-change-transform hover:[animation-play-state:paused] motion-reduce:animate-none ${
                paused ? "[animation-play-state:paused]" : ""
              }`}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onTouchStart={() => setPaused(true)}
              onTouchEnd={() => setPaused(false)}
            >
              {marqueeProjects.map((project, index) => (
                <article
                  key={`${project.id}-${index}`}
                  className="flex w-[340px] max-[420px]:w-[85vw] flex-none flex-col gap-4 rounded-[16px] border border-[#E0E0E0] bg-white p-7 transition-all duration-[220ms] hover:-translate-y-[5px] hover:shadow-[0_16px_48px_rgba(0,0,0,0.09)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex flex-col items-start">
                      <div className=" flex justify-start items-center gap-[10px]">
                        <span className="text-[1.5rem]" aria-hidden="true">
                          {project.emoji}
                        </span>
                         <h3 className="text-[1.08rem] font-bold text-[#222222]">
                            {project.title}
                          </h3>
                      </div>
                          <p className="mt-px mb-4 text-[0.78rem] text-[#7B7B7B]">
                            {project.subtitle}
                          </p>
                        </div>
                      <p className="mt-0.5 text-[0.75rem] italic text-[#7B7B7B]">
                        {project.stack}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-[6px] rounded-[6px] border border-[#D4D4D4] bg-[#F0F0F0] px-3 py-[5px] text-[0.72rem] font-medium text-[#3a3a3a] transition-colors hover:bg-[#E8E8E8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex-1 text-[0.88rem] leading-[1.7] text-[#4a4a4a]">
                    <ul className="list-disc pl-[18px]">
                      {project.bullets.map((b, i) => (
                        <li key={i} className="mb-1.5">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-1.5 rounded-[8px] border border-[#D4D4D4] px-[14px] py-[7px] text-[0.82rem] font-semibold text-[#222222] transition-colors hover:bg-[#F8F8F8] hover:opacity-100"
                      id={`project-link-${project.id}`}
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      View Project <ExternalIcon />
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
