import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

const sections = [
  { id: "home", label: "Home" },
  { id: "institutions", label: "Institutions" },
  { id: "courses", label: "Features" },
  { id: "teachers", label: "Teachers" },
  { id: "students", label: "Students" },
  { id: "pricing", label: "Pricing" },
];

export function ScrollChrome() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const [active, setActive] = useState("home");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    for (const sec of sections) {
      const el = document.getElementById(sec.id);
      if (!el) continue;

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActive(sec.id);
            }
          }
        },
        { rootMargin: "-42% 0px -48% 0px" }
      );

      observer.observe(el);
      observers.push(observer);
    }

    return () => {
      for (const obs of observers) obs.disconnect();
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-transparent"
      >
        <motion.div
          className="h-full w-full origin-left bg-gradient-to-r from-[#2F6BFF] via-[#7C3AED] to-[#EC4899]"
          style={reduce ? { scaleX: 0 } : { scaleX }}
        />
      </div>

      <nav
        aria-label="Page sections"
        className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 rounded-full border border-[#E7E3F4]/90 bg-white/75 px-2.5 py-3.5 shadow-[0_12px_36px_rgba(30,27,75,0.08)] backdrop-blur-md 2xl:flex"
      >
        {sections.map((sec) => {
          const isActive = active === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-label={`Jump to ${sec.label}`}
              className="group relative flex items-center justify-center py-0.5"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-5 w-2 bg-gradient-to-b from-[#2F6BFF] to-[#7C3AED] shadow-[0_0_12px_rgba(124,58,237,0.45)]"
                    : "h-2 w-2 bg-slate-300 group-hover:scale-125 group-hover:bg-violet-400"
                }`}
              />
              <span className="pointer-events-none absolute left-7 -translate-x-1 whitespace-nowrap rounded-lg border border-[#E7E3F4] bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 opacity-0 shadow-sm transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
                {sec.label}
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
