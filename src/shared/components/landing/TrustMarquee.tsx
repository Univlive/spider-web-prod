import { motion, useReducedMotion } from "framer-motion";

type InstituteLogo = {
  name: string;
  alt: string;
  src: string;
  frame: string;
  dark?: boolean;
};

const institutes: InstituteLogo[] = [
  {
    name: "Parmeet Singh Classes",
    alt: "Parmeet Singh Classes",
    src: "/institute1_logo.jpeg",
    frame: "rounded-full",
  },
  {
    name: "CA Neha's Economics Classes",
    alt: "CA Neha's Economics Classes",
    src: "/institute2_logo.jpeg",
    frame: "rounded-xl",
  },
  {
    name: "Adhyayanam Academy",
    alt: "Adhyayanam Academy",
    src: "/institute3_logo.jpeg",
    frame: "rounded-xl",
    dark: true,
  },
  {
    name: "SRT Coaching",
    alt: "SRT Coaching",
    src: "/institute4_logo.jpg",
    frame: "rounded-xl",
  },
  {
    name: "Aryans Institute of Education",
    alt: "Aryans Institute of Education",
    src: "/institute4_logo.jpeg",
    frame: "rounded-full",
  },
  {
    name: "Saify Education Academy",
    alt: "Saify Education Academy",
    src: "/institute5_logo.jpeg",
    frame: "rounded-xl",
  },
  {
    name: "Future Pioneers",
    alt: "Building Future Pioneers",
    src: "/institute6_logo.jpeg",
    frame: "rounded-xl",
  },
  {
    name: "Partner Institute",
    alt: "Partner Coaching Institute",
    src: "/institute7_logo.jpeg",
    frame: "rounded-xl",
  },
  {
    name: "HumanitiesPro",
    alt: "HumanitiesPro",
    src: "/institute8_logo.jpeg",
    frame: "rounded-xl",
  },
  {
    name: "Commerce Brothers",
    alt: "Commerce Brothers",
    src: "/institute9_logo.jpeg",
    frame: "rounded-xl",
  },
];

function InstituteCard({ item }: { item: InstituteLogo }) {
  return (
    <div className="group flex h-[154px] w-[190px] shrink-0 flex-col items-center justify-between rounded-2xl border border-[#E7E3F4] bg-white/95 p-4 shadow-[0_10px_28px_rgba(30,27,75,0.05)] backdrop-blur transition-transform duration-300 hover:-translate-y-1 sm:h-[168px] sm:w-[216px] sm:p-5">
      <div
        className={`flex h-20 w-full items-center justify-center overflow-hidden sm:h-24 ${
          item.dark ? "rounded-xl bg-[#09090B] px-3 py-2" : "px-1"
        }`}
      >
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          className={`max-h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04] ${item.frame}`}
        />
      </div>
      <p className="mt-3 line-clamp-1 text-center text-xs font-semibold tracking-tight text-slate-600 sm:text-[13px]">
        {item.name}
      </p>
    </div>
  );
}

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
      </div>

      {reduce ? (
        <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 sm:grid-cols-3 md:grid-cols-5 md:px-8">
          {institutes.map((item) => (
            <InstituteCard key={item.src} item={item} />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="trust-marquee-viewport relative mx-auto max-w-[1440px] overflow-hidden py-2"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F6F4FB] to-transparent md:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F6F4FB] to-transparent md:w-24" />

          <div className="trust-marquee-track gap-4 sm:gap-5">
            <div className="flex shrink-0 gap-4 sm:gap-5">
              {institutes.map((item) => (
                <InstituteCard key={item.src} item={item} />
              ))}
            </div>
            <div className="flex shrink-0 gap-4 sm:gap-5" aria-hidden="true">
              {institutes.map((item) => (
                <InstituteCard key={`dup-${item.src}`} item={item} />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
