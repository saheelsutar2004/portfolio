"use client";

import AnimatedSection from "./AnimatedSection";
import { Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact">
      <div className="mx-auto max-w-275 px-6 py-24 max-[768px]:px-5 max-[768px]:py-18">
        <AnimatedSection>
          <div className="rounded-3xl border border-[#E0E0E0] bg-[linear-gradient(160deg,#FFFFFF_0%,#F8F8F8_100%)] p-8 shadow-[0_16px_48px_rgba(0,0,0,0.04)] max-[768px]:p-6">
            <p className="mb-2 text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-[#7B7B7B]">
              Contact Me
            </p>
            <h2 className="text-[clamp(1.8rem,4vw,2.5rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[#222222]">
              Let&apos;s build something together.
            </h2>
            <p className="mt-3 max-w-180 text-[1rem] leading-[1.7] text-[#7B7B7B]">
              If you&apos;d like to collaborate, discuss an opportunity, or just
              reach out, send me an email and I&apos;ll get back to you.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 max-[768px]:flex-col max-[768px]:items-start">
              <a
                href="mailto:saheel.y.sutar2004@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#222222] bg-[#222222] px-6 py-3 text-[0.92rem] font-semibold text-white transition-[background,color,transform,opacity] duration-200 hover:-translate-y-px hover:bg-[#3a3a3a] hover:opacity-100"
                id="contact-email"
              >
                <Mail size={16} strokeWidth={2.25} />
                Email me
              </a>
             
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}