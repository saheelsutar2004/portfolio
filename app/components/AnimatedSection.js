"use client";

import { useEffect, useRef } from "react";

export default function AnimatedSection({ children, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("opacity-100", "translate-y-0");
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`translate-y-7 opacity-0 transition-[opacity,transform] duration-[550ms] ease-out ${className}`}
    >
      {children}
    </div>
  );
}
