import { useRef } from "react";
import { Award, Check, MessageCircle, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MagneticButton } from "@shared/components/landing/ui/MagneticButton";
import { Reveal } from "@shared/components/landing/ui/Reveal";

const features = [
  "Pay After 15 Days",
  "25 full-length CBT tests per subject",
  "5 All India Level Mock Tests Per Subject",
  "Section-Wise Mock Tests",
  "Priority call & chat support",
  "Personalized preference sheet",
  "Mentorship sessions with top university & college students",
  "Exclusive WhatsApp teacher community (fast CUET updates & discussions)",
];

const leftFlank = [
  {
    icon: ShieldCheck,
    title: "Zero Upfront Risk",
    sub: "Run your batch for 15 days before paying a rupee.",
    tint: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Teacher Desk",
    sub: "Instant NTA updates & faculty support on priority.",
    tint: "bg-violet-50 text-violet-600",
  },
];

const rightFlank = [
  {
    icon: Award,
    title: "All-India Rank Engine",
    sub: "Benchmark students against batches nationwide.",
    tint: "bg-blue-50 text-[#2F6BFF]",
  },
  {
    icon: TrendingUp,
    title: "Parent-Ready Reports",
    sub: "Question-wise accuracy & time charts ready next morning.",
    tint: "bg-amber-50 text-amber-600",
  },
];

export function GrowthPlan() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-36, 36]);

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-white via-[#FAF8FF] to-white py-20 md:py-28"
    >
      <div
        className="grid-overlay-light pointer-events-none absolute inset-0 opacity-75"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl"
      />

      <div id="get-started" className="relative mx-auto max-w-7xl scroll-mt-28 px-5 md:px-8">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-600">
            For coaching centers
          </p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#14142B] sm:text-5xl">
            Everything your batch needs
          </h2>
        </Reveal>

        <div className="relative mt-14 grid items-center gap-8 lg:grid-cols-[1fr_minmax(0,440px)_1fr] xl:gap-12">
          <motion.div
            style={reduce ? undefined : { y: leftY }}
            className="hidden flex-col gap-6 lg:flex"
          >
            {leftFlank.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={reduce ? false : { opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className={`rounded-2xl border border-[#E7E3F4] bg-white/85 p-5 shadow-[0_14px_36px_rgba(30,27,75,0.06)] backdrop-blur-md ${
                    idx === 1 ? "xl:-translate-x-4" : "xl:translate-x-2"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${item.tint}`}
                    >
                      <Icon size={18} />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#14142B]">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.sub}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[440px]"
          >
            <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[48px] bg-gradient-to-br from-violet-400/35 via-fuchsia-300/25 to-blue-400/30 blur-2xl" />

            <div className="relative rounded-[32px] bg-gradient-to-b from-violet-400 via-fuchsia-300 to-indigo-400 p-[1.5px] shadow-[0_30px_80px_-20px_rgba(109,40,217,0.45)]">
              <div className="rounded-[30px] bg-white px-6 pb-8 pt-10 sm:px-9">
                <span className="absolute left-1/2 top-0 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-[#7C3AED] px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg shadow-violet-500/30">
                  <Sparkles size={12} />
                  Most Popular
                </span>

                <h3 className="text-2xl font-extrabold tracking-tight text-[#14142B]">
                  Growth Plan
                </h3>
                <p className="mt-1 text-sm text-slate-500">Best for growing coaching centers</p>
                <p className="mt-5 text-lg font-semibold tracking-tight text-violet-700">
                  Start now. Pay after 15 days.
                </p>

                <div className="mt-6 flex flex-col gap-2.5">
                  <MagneticButton
                    href="#contact"
                    strength={0.16}
                    className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(109,40,217,0.35)]"
                  >
                    Get Started
                  </MagneticButton>
                  <MagneticButton
                    href="#contact"
                    strength={0.16}
                    className="inline-flex w-full cursor-pointer items-center justify-center rounded-full border border-violet-200 bg-white py-3.5 text-sm font-semibold text-violet-700"
                  >
                    Book a Demo
                  </MagneticButton>
                </div>

                <ul className="mt-7 space-y-3.5">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-[15px] leading-snug text-slate-700"
                    >
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-violet-50 text-violet-600">
                        <Check size={13} strokeWidth={2.8} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            style={reduce ? undefined : { y: rightY }}
            className="hidden flex-col gap-6 lg:flex"
          >
            {rightFlank.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className={`rounded-2xl border border-[#E7E3F4] bg-white/85 p-5 shadow-[0_14px_36px_rgba(30,27,75,0.06)] backdrop-blur-md ${
                    idx === 0 ? "xl:translate-x-4" : "xl:-translate-x-2"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${item.tint}`}
                    >
                      <Icon size={18} />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#14142B]">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.sub}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
