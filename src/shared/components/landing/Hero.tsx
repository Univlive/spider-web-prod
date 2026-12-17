import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Award, BarChart3, CheckCircle2 } from "lucide-react";
import { InquiryForm } from "@shared/components/landing/InquiryForm";
import { MagneticButton } from "@shared/components/landing/ui/MagneticButton";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const leftOrbY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const rightOrbY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative scroll-mt-24 overflow-hidden pb-10 pt-24 md:pb-16 md:pt-32"
    >
      <div className="grid-overlay-light pointer-events-none absolute inset-0" />

      <motion.div
        style={reduce ? undefined : { y: leftOrbY }}
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-violet-300/50 blur-3xl lg:-left-16 lg:h-[420px] lg:w-[420px]"
      />
      <motion.div
        style={reduce ? undefined : { y: rightOrbY }}
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-20 h-96 w-96 rounded-full bg-blue-300/45 blur-3xl lg:-right-12 lg:h-[460px] lg:w-[460px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-fuchsia-200/40 blur-3xl"
      />

      <motion.svg
        aria-hidden="true"
        style={reduce ? undefined : { rotate: ringRotate }}
        viewBox="0 0 260 260"
        className="pointer-events-none absolute -left-24 bottom-8 hidden h-64 w-64 text-violet-400/20 lg:block"
      >
        <circle
          cx="130"
          cy="130"
          r="110"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
        <circle
          cx="130"
          cy="130"
          r="76"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        <circle cx="130" cy="20" r="4" fill="#7C3AED" fillOpacity="0.35" />
      </motion.svg>

      <motion.svg
        aria-hidden="true"
        style={reduce ? undefined : { rotate: ringRotate }}
        viewBox="0 0 280 280"
        className="pointer-events-none absolute -right-24 top-16 hidden h-72 w-72 text-blue-400/20 lg:block"
      >
        <circle
          cx="140"
          cy="140"
          r="120"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="8 8"
        />
        <circle cx="140" cy="140" r="84" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="260" cy="140" r="4.5" fill="#2F6BFF" fillOpacity="0.4" />
      </motion.svg>

      <motion.div
        aria-hidden="true"
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={reduce ? undefined : { duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-24 left-8 hidden items-center gap-2.5 rounded-2xl border border-white/80 bg-white/75 px-3.5 py-2.5 shadow-[0_14px_32px_rgba(30,27,75,0.08)] backdrop-blur-md 2xl:flex"
      >
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-violet-100 text-violet-600">
          <CheckCircle2 size={16} />
        </span>
        <span>
          <span className="block text-xs font-bold text-slate-900">25 Full-Length Mocks</span>
          <span className="block text-[11px] text-slate-500">NTA CBT interface</span>
        </span>
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={reduce ? undefined : { y: [0, 10, 0] }}
        transition={
          reduce ? undefined : { duration: 7.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }
        }
        className="pointer-events-none absolute right-8 top-32 hidden items-center gap-2.5 rounded-2xl border border-white/80 bg-white/75 px-3.5 py-2.5 shadow-[0_14px_32px_rgba(30,27,75,0.08)] backdrop-blur-md 2xl:flex"
      >
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-blue-100 text-[#2F6BFF]">
          <Award size={16} />
        </span>
        <span>
          <span className="block text-xs font-bold text-slate-900">All-India Rank Sync</span>
          <span className="block text-[11px] text-slate-500">Instant batch analytics</span>
        </span>
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={
          reduce ? undefined : { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }
        }
        className="pointer-events-none absolute bottom-20 right-10 hidden items-center gap-2.5 rounded-2xl border border-white/80 bg-white/75 px-3.5 py-2.5 shadow-[0_14px_32px_rgba(30,27,75,0.08)] backdrop-blur-md 2xl:flex"
      >
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-100 text-emerald-600">
          <BarChart3 size={16} />
        </span>
        <span>
          <span className="block text-xs font-bold text-slate-900">Pay After 15 Days</span>
          <span className="block text-[11px] text-slate-500">Zero upfront cost</span>
        </span>
      </motion.div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
            }}
          >
            <span className="inline-flex animate-glow-pulse items-center gap-2.5 rounded-full border border-blue-100 bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-slate-700 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              100+ Coaching Center Trusted Us
            </span>
          </motion.div>

          <motion.h1
            variants={{
              hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 22 },
              show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
            }}
            className="mt-6 max-w-xl text-[2.35rem] font-extrabold leading-[1.06] tracking-tight text-[#14142B] sm:text-5xl md:text-6xl lg:text-[4rem]"
          >
            CUET Test Series &amp; Platform{" "}
            <span className="mt-1 block">
              for your{" "}
              <span lang="hi" className="text-hindi font-devanagari">
                “कोचिंग सेंटर”
              </span>
            </span>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
            }}
            className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Exam-day mocks, all-India ranks, and faculty analytics — ready for your center to run
            under its own name.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
            }}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <MagneticButton
              href="#contact"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2F6BFF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(47,107,255,0.38)]"
            >
              Get Started For Free
              <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton
              href="#contact"
              strength={0.28}
              className="inline-flex cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm"
            >
              Book A Demo
            </MagneticButton>
          </motion.div>

          <motion.p
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { duration: 0.6, ease: EASE } },
            }}
            className="mt-5 text-sm text-slate-500"
          >
            No setup fee. Pay after 15 days.
          </motion.p>
        </motion.div>

        <InquiryForm />
      </div>
    </section>
  );
}
