import { useRef } from "react";
import { ArrowRight, Layers, Sparkles } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MagneticButton } from "@shared/components/landing/ui/MagneticButton";
import { Reveal } from "@shared/components/landing/ui/Reveal";
import { TiltCard } from "@shared/components/landing/ui/TiltCard";

const cards = [
  {
    src: "/card1.png",
    alt: "25 Full-Length CBT Tests — Case-based, fill-in-the-blanks, statement-based, match-the-following, and assertion-reasoning",
  },
  {
    src: "/card2.png",
    alt: "Real Exam-Like Test Experience — CUET CBT simulation, instant result preparation, All India Rank, authentic interface and timer",
  },
  {
    src: "/card3.png",
    alt: "Compete with Students from Other Institutes — Special All-India tests to benchmark your batch",
  },
  {
    src: "/card4.png",
    alt: "Dedicated Support Team — Helping you throughout the day with queries or technical issues",
  },
  {
    src: "/card5.png",
    alt: "AI-Powered Advanced Analytics — Question-wise accuracy, time taken, and weak areas",
  },
  {
    src: "/card6.png",
    alt: "Start Now. Pay After 15 Days. — No setup fees, no upfront payment",
  },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function WhyChooseUs() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftFloatY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const rightFloatY = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const pathLength = useTransform(scrollYProgress, [0.08, 0.72], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="courses"
      className="relative scroll-mt-24 overflow-hidden bg-[#F3EFFB] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-violet-300/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-16 h-96 w-96 rounded-full bg-blue-300/30 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: "radial-gradient(rgba(109,40,217,0.16) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse at center, transparent 42%, black 92%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, transparent 42%, black 92%)",
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 800"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      >
        <motion.path
          d="M-60 220 C 160 110, 260 370, 480 280 S 940 160, 1180 290 S 1380 420, 1520 310"
          stroke="url(#ribbonA)"
          strokeWidth="2"
          strokeLinecap="round"
          style={reduce ? undefined : { pathLength }}
        />
        <motion.path
          d="M-60 560 C 180 650, 320 440, 560 520 S 980 660, 1220 530 S 1400 410, 1520 490"
          stroke="url(#ribbonB)"
          strokeWidth="2"
          strokeLinecap="round"
          style={reduce ? undefined : { pathLength }}
        />
        <defs>
          <linearGradient
            id="ribbonA"
            x1="0"
            y1="0"
            x2="1440"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#2F6BFF" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#EC4899" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient
            id="ribbonB"
            x1="0"
            y1="0"
            x2="1440"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2F6BFF" stopOpacity="0.24" />
            <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.28" />
          </linearGradient>
        </defs>
      </svg>

      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: leftFloatY }}
        className="pointer-events-none absolute left-6 top-1/3 hidden max-w-[180px] rounded-2xl border border-white/80 bg-white/80 p-3.5 shadow-[0_16px_40px_rgba(80,60,140,0.08)] backdrop-blur-md 2xl:block"
      >
        <div className="flex items-center gap-2 text-xs font-bold text-[#14142B]">
          <span className="grid h-6 w-6 place-items-center rounded-lg bg-violet-100 text-violet-600">
            <Layers size={13} />
          </span>
          NTA Interface
        </div>
        <p className="mt-1.5 text-[11px] leading-snug text-slate-500">
          Section timer, question palette &amp; instant rank calculation.
        </p>
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: rightFloatY }}
        className="pointer-events-none absolute bottom-1/3 right-6 hidden max-w-[180px] rounded-2xl border border-white/80 bg-white/80 p-3.5 shadow-[0_16px_40px_rgba(80,60,140,0.08)] backdrop-blur-md 2xl:block"
      >
        <div className="flex items-center gap-2 text-xs font-bold text-[#14142B]">
          <span className="grid h-6 w-6 place-items-center rounded-lg bg-blue-100 text-[#2F6BFF]">
            <Sparkles size={13} />
          </span>
          Faculty Ready
        </div>
        <p className="mt-1.5 text-[11px] leading-snug text-slate-500">
          Clear topic insights ready for parent review next morning.
        </p>
      </motion.div>

      <div className="relative mx-auto max-w-[1060px] px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-[#14142B] sm:text-5xl">
            Why Coaching Centers Love Us!
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-500 sm:text-lg">
            A test desk your faculty can run on exam day, and explain to parents the next morning.
          </p>
        </Reveal>

        <motion.div
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {cards.map((card, index) => (
            <motion.div
              key={card.src}
              className="mx-auto w-full max-w-[340px] sm:max-w-none"
              variants={{
                hidden: { opacity: 0, y: 26 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: EASE },
                },
              }}
            >
              <TiltCard className="overflow-hidden rounded-[26px] border border-white/90 bg-white shadow-[0_16px_42px_rgba(80,60,140,0.09)] sm:rounded-[28px]">
                <div className="relative aspect-[1792/2400] w-full overflow-hidden">
                  <img
                    src={card.src}
                    alt={card.alt}
                    width={1792}
                    height={2400}
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        <Reveal
          className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row"
          delay={0.1}
        >
          <MagneticButton
            href="#contact"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#7C3AED] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(124,58,237,0.35)]"
          >
            Get Started for Free
            <ArrowRight size={16} />
          </MagneticButton>
          <MagneticButton
            href="#contact"
            strength={0.28}
            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-violet-200 bg-white px-6 py-3.5 text-sm font-semibold text-violet-700"
          >
            Book a Demo
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}
