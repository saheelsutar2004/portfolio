"use client";

import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

function GithubIcon() {
  return (
    <svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-[100] border-b border-[#E0E0E0] bg-[rgba(255,255,255,0.88)] backdrop-blur-[12px] transition-shadow ${
          scrolled ? "shadow-[0_4px_24px_rgba(0,0,0,0.07)]" : ""
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="mx-auto flex h-16 max-w-[1100px] items-center justify-between px-6">

          {/* Desktop links */}
          <ul className="m-0 flex list-none items-center gap-8 p-0 max-[768px]:hidden">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-[0.88rem] font-medium text-[#7B7B7B] transition-colors hover:text-[#222222] hover:opacity-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Social icons (desktop) */}
          <div className="flex items-center gap-[30px] max-[768px]:hidden">
            <a
              href="https://github.com/Saheelsutar/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="text-[#7B7B7B] transition-colors hover:text-[#222222]"
            >
              <GithubIcon />
            </a>
            <a
              href="https://www.linkedin.com/in/saheel-sutar-76214a24a/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="text-[#7B7B7B] transition-colors hover:text-[#222222]"
            >
              <LinkedinIcon />
            </a>
          </div>

          {/* Hamburger */}
          <div className="max-[768px]:flex max-[768px]:gap-4 hidden">
          <button
            type="button"
            className="hidden flex-col gap-[5px] border-0 bg-transparent p-1 max-[768px]:flex"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            id="nav-hamburger"
          >
            <span
              className={`block h-[2px] w-[22px] rounded-[2px] bg-[#222222] transition-all duration-[250ms] ${
                menuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-[22px] rounded-[2px] bg-[#222222] transition-all duration-[250ms] ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-[2px] w-[22px] rounded-[2px] bg-[#222222] transition-all duration-[250ms] ${
                menuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
          <h2 className="font-bold font-mono">Saheel Sutar</h2>
          </div>
        </div>

        {/* Mobile dropdown */}
        <div
          className={`${
            menuOpen ? "flex" : "hidden"
          } flex-col gap-0 border-t border-[#E0E0E0] bg-[rgba(255,255,255,0.96)] py-3 pb-5 pt-3`}
          aria-hidden={!menuOpen}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="px-6 py-3 text-[0.95rem] font-medium text-[#3a3a3a] transition-colors hover:bg-[#F8F8F8] hover:opacity-100"
            >
              {link.label}
            </a>
          ))}
          <div className="flex justify-start items-center gap-10 px-6 py-3">
            <a
              href="https://github.com/Saheelsutar/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7B7B7B] transition-colors hover:text-[#222222]"
            >
              <GithubIcon />
            </a>
            <a
              href="https://www.linkedin.com/in/saheel-sutar-76214a24a/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7B7B7B] transition-colors hover:text-[#222222]"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>
      </nav>

      {/* Scroll to top */}
      <button
        type="button"
        className={`fixed bottom-7 right-7 z-[99] max-[420px]:hidden flex h-11 w-11 items-center justify-center rounded-full bg-[#222222] text-white shadow-[0_4px_16px_rgba(0,0,0,0.18)] transition-all opacity-0 pointer-events-none hover:-translate-y-[3px] ${
          showTop ? "opacity-100 pointer-events-auto" : ""
        }`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        id="scroll-to-top"
      >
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
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>
    </>
  );
}
