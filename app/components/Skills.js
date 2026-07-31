import AnimatedSection from "./AnimatedSection";

const skillGroups = [
  {
    label: "Core Competencies",
    items: ["Data Structures & Algorithms", "Object-Oriented Programming"],
  },
  {
    label: "Languages",
    items: ["JavaScript", "Python", "C++", "C", "Java", "SQL"],
  },
  {
    label: "Frameworks & Libraries",
    items: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "FastAPI",
      "LangChain",
      "Tailwind CSS",
    ],
  },
  {
    label: "Tools & Platforms",
    items: ["Git", "GitHub", "Vercel", "Postman", "Cloudinary"],
  },
 
  {
    label: "Databases",
    items: ["MongoDB", "MariaDB"],
  },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="mx-auto max-w-[1100px] px-6 py-24 max-[768px]:px-5 max-[768px]:py-[72px]">
        <AnimatedSection>
          <h2 className="relative mb-2 inline-block text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[#222222] after:mt-[10px] after:block after:h-[3px] after:w-12 after:rounded-[2px] after:bg-[#7B7B7B] after:content-['']">
            Technical Skills
          </h2>
          <p className="mb-12 mt-1.5 text-[1rem] text-[#7B7B7B]">
            Technologies I work with
          </p>

          <div className="grid gap-8 [grid-template-columns:repeat(auto-fill,minmax(300px,1fr))] max-[640px]:grid-cols-1">
            {skillGroups.map((group) => (
              <div key={group.label} className="mb-8">
                <p className="mb-3 text-[0.75rem] font-bold uppercase tracking-[0.1em] text-[#7B7B7B]">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-[6px] rounded-[6px] border border-[#D4D4D4] bg-[#F0F0F0] px-3 py-[5px] text-[0.78rem] font-medium text-[#3a3a3a] transition-colors hover:bg-[#E8E8E8]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
