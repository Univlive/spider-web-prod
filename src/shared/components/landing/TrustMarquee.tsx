import { motion, useReducedMotion } from "framer-motion";

const institutes = [
  {
    name: "Parmeet Singh Classes",
    src: "/institute1_logo.jpeg",
    width: 554,
    height: 554,
    frame: "rounded-full",
    dark: false,
  },
  {
    name: "CA Neha's Economics Classes",
    src: "/institute2_logo.jpeg",
    width: 656,
    height: 200,
    frame: "rounded-xl",
    dark: false,
  },
  {
    name: "Adhyayanam Academy",
    src: "/institute3_logo.jpeg",
    width: 299,
    height: 115,
    frame: "rounded-xl",
    dark: true,
  },
  {
    name: "SRT Coaching",
    src: "/institute4_logo.jpg",
    width: 798,
    height: 636,
    frame: "rounded-xl",
    dark: false,
  },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function TrustMarquee() {
  const reduce = useReducedMotion();

  return (
    <section
      id="institutions"
      className="relative overflow-hidden py-12 md:py-16"
      aria-label="Trusted by top institutions"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#E7E3F4] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-[min(92vw,960px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-200/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-7 flex items-center justify-center gap-4">
          <span className="hidden h-px w-16 bg-gradient-to-r from-transparent to-slate-300 sm:block" />
          <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 sm:text-sm">
            Trusted by top institutions
          </p>
          <span className="hidden h-px w-16 bg-gradient-to-l from-transparent to-slate-300 sm:block" />
        </div>

        <motion.div
          className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4"
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {institutes.map((item) => (
            <motion.div
              key={item.src}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: EASE },
                },
              }}
              whileHover={reduce ? undefined : { y: -4 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="group flex flex-col items-center justify-between rounded-2xl border border-[#E7E3F4] bg-white/95 p-4 shadow-[0_10px_28px_rgba(30,27,75,0.05)] backdrop-blur sm:p-5"
            >
              <div
                className={`flex h-20 w-full items-center justify-center overflow-hidden sm:h-24 ${
                  item.dark ? "rounded-xl bg-[#09090B] px-3 py-2" : "px-1"
                }`}
              >
                <img
                  src={item.src}
                  alt={item.name}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className={`max-h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03] ${item.frame}`}
                />
              </div>
              <p className="mt-3 text-center text-xs font-semibold tracking-tight text-slate-600 sm:text-[13px]">
                {item.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
