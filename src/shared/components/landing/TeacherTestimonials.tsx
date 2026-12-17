import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Play, Quote, Volume2 } from "lucide-react";
import { Reveal } from "@shared/components/landing/ui/Reveal";

const teachers = [
  {
    id: "teacher-1",
    title: "Partner Educator — CUET Batch",
    subtitle: "Mock test desk & exam-day experience",
    src: "/teacher1_video.mp4#t=0.001",
    wash: "from-violet-500 via-indigo-500 to-blue-500",
  },
  {
    id: "teacher-2",
    title: "Academic Faculty — Test Series",
    subtitle: "Batch analytics & student progress",
    src: "/teacher2_video.mp4#t=0.001",
    wash: "from-sky-500 via-blue-600 to-indigo-700",
  },
  {
    id: "teacher-3",
    title: "Coaching Director — Partner Review",
    subtitle: "Onboarding & dedicated support",
    src: "/teacher3_video.mp4#t=0.001",
    wash: "from-fuchsia-500 via-purple-600 to-indigo-600",
  },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function TeacherTestimonials() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const quoteLeftY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const quoteRightY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      ref={sectionRef}
      id="teachers"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-white via-[#FAF8FF] to-white py-20 md:py-28"
      aria-labelledby="teachers-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl"
      />

      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: quoteLeftY }}
        className="pointer-events-none absolute left-8 top-40 hidden rounded-2xl border border-[#E7E3F4] bg-white/80 p-3.5 shadow-[0_14px_34px_rgba(30,27,75,0.06)] backdrop-blur-md 2xl:block"
      >
        <Quote size={20} className="text-violet-500" />
        <p className="mt-2 max-w-[150px] text-[11px] font-medium leading-snug text-slate-500">
          Real faculty feedback recorded in their classrooms.
        </p>
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: quoteRightY }}
        className="pointer-events-none absolute bottom-36 right-8 hidden rounded-2xl border border-[#E7E3F4] bg-white/80 p-3.5 shadow-[0_14px_34px_rgba(30,27,75,0.06)] backdrop-blur-md 2xl:block"
      >
        <div className="flex items-center gap-1.5">
          <Volume2 size={14} className="text-[#2F6BFF]" />
          <span className="text-xs font-bold text-[#14142B]">Click to watch</span>
        </div>
        <p className="mt-1 max-w-[150px] text-[11px] leading-snug text-slate-500">
          Plays one educator story at a time with clear audio.
        </p>
      </motion.div>

      <div className="relative mx-auto max-w-[1020px] px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2
            id="teachers-heading"
            className="text-4xl font-extrabold tracking-tight text-[#14142B] sm:text-5xl"
          >
            What Teachers Say About Us
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-500 sm:text-lg">
            Faculty who run CUET batches, sharing how the test desk works on exam day.
          </p>
        </Reveal>

        <motion.div
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          {teachers.map((teacher) => (
            <motion.div
              key={teacher.id}
              className="mx-auto w-full max-w-[300px] md:max-w-[310px]"
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
              }}
            >
              <VideoCard
                teacher={teacher}
                isActive={activeId === teacher.id}
                onSelect={() => setActiveId(teacher.id)}
                onDeactivate={() => setActiveId((curr) => (curr === teacher.id ? null : curr))}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function VideoCard({
  teacher,
  isActive,
  onSelect,
  onDeactivate,
}: {
  teacher: (typeof teachers)[number];
  isActive: boolean;
  onSelect: () => void;
  onDeactivate: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isActiveRef = useRef(isActive);
  const onDeactivateRef = useRef(onDeactivate);
  const [ready, setReady] = useState(false);
  const [durationLabel, setDurationLabel] = useState("");

  onDeactivateRef.current = onDeactivate;

  useEffect(() => {
    isActiveRef.current = isActive;
    const video = videoRef.current;
    if (!video) return;

    if (!isActive && !video.paused) {
      video.pause();
    }
  }, [isActive]);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && video.preload === "none") {
            video.preload = "metadata";
            preloadObserver.disconnect();
          }
        }
      },
      { rootMargin: "300px 0px" }
    );

    const offscreenObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && isActiveRef.current && !video.paused) {
            video.pause();
            onDeactivateRef.current();
          }
        }
      },
      { threshold: 0.05 }
    );

    preloadObserver.observe(container);
    offscreenObserver.observe(container);

    return () => {
      preloadObserver.disconnect();
      offscreenObserver.disconnect();
    };
  }, []);

  function handlePlayClick() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    onSelect();
    video.play().catch(() => {
      video.muted = true;
      video.play().catch(() => {});
    });
  }

  return (
    <article
      className={`group overflow-hidden rounded-[26px] border bg-white transition duration-300 ${
        isActive
          ? "border-[#2F6BFF]/70 shadow-[0_24px_60px_rgba(47,107,255,0.18)] ring-2 ring-[#2F6BFF]/30"
          : "border-[#E7E3F4] shadow-[0_18px_46px_rgba(30,27,75,0.08)] hover:-translate-y-1 hover:shadow-[0_24px_56px_rgba(30,27,75,0.12)]"
      }`}
    >
      <div
        ref={containerRef}
        className="relative aspect-[478/850] w-full overflow-hidden bg-slate-950"
      >
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-br ${teacher.wash} transition-opacity duration-500 ${
            ready ? "opacity-0" : "opacity-90"
          }`}
        />

        <video
          ref={videoRef}
          src={teacher.src}
          width={478}
          height={850}
          playsInline
          preload="none"
          controls={isActive}
          onLoadedMetadata={(e) => {
            const formatted = formatDuration(e.currentTarget.duration);
            if (formatted) setDurationLabel(formatted);
          }}
          onLoadedData={() => setReady(true)}
          onEnded={() => {
            if (videoRef.current) videoRef.current.currentTime = 0.001;
            onDeactivate();
          }}
          className="relative z-10 h-full w-full object-cover"
          aria-label={`Teacher feedback video: ${teacher.title}`}
        />

        {!isActive && (
          <button
            type="button"
            onClick={handlePlayClick}
            aria-label={`Play testimonial: ${teacher.title}`}
            className="absolute inset-0 z-20 flex cursor-pointer flex-col items-center justify-center bg-gradient-to-t from-black/55 via-black/15 to-black/10 transition duration-300 hover:bg-black/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2F6BFF]"
          >
            {durationLabel ? (
              <span className="absolute right-3.5 top-3.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-white backdrop-blur-md">
                {durationLabel}
              </span>
            ) : null}

            <span className="grid h-16 w-16 place-items-center rounded-full border border-white/60 bg-white/90 text-[#14142B] shadow-[0_14px_40px_rgba(15,23,42,0.38)] backdrop-blur transition duration-300 group-hover:scale-110 group-hover:bg-white">
              <Play size={24} className="ml-0.5 text-[#2F6BFF]" fill="currentColor" />
            </span>

            <span className="mt-3 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
              Watch story
            </span>
          </button>
        )}
      </div>

      <div className="px-5 py-4">
        <p className="text-sm font-bold tracking-tight text-[#14142B] sm:text-[15px]">
          {teacher.title}
        </p>
        <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{teacher.subtitle}</p>
      </div>
    </article>
  );
}
