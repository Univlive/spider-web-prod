import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Quote, Volume2 } from "lucide-react";
import { Reveal } from "@shared/components/landing/ui/Reveal";
import {
  TestimonialVideoCard,
  type TestimonialVideoItem,
} from "@shared/components/landing/ui/TestimonialVideoCard";

const teachers: TestimonialVideoItem[] = [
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
  {
    id: "teacher-4",
    title: "Senior Faculty — Classroom Experience",
    subtitle: "Student readiness & test evaluation",
    src: "/teacher4_video.mp4#t=0.001",
    wash: "from-emerald-500 via-teal-600 to-cyan-600",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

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

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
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
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          {teachers.map((teacher) => (
            <motion.div
              key={teacher.id}
              className="mx-auto w-full max-w-[300px] lg:max-w-none"
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
              }}
            >
              <TestimonialVideoCard
                item={teacher}
                isActive={activeId === teacher.id}
                onSelect={() => setActiveId(teacher.id)}
                onDeactivate={() => setActiveId((curr) => (curr === teacher.id ? null : curr))}
                ctaLabel="Watch story"
                ariaRoleLabel="Teacher feedback video"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
