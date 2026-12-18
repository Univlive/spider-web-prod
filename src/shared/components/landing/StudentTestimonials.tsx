import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Reveal } from "@shared/components/landing/ui/Reveal";
import {
  TestimonialVideoCard,
  type TestimonialVideoItem,
} from "@shared/components/landing/ui/TestimonialVideoCard";

const studentVideos: TestimonialVideoItem[] = [
  {
    id: "student-video-1",
    title: "CUET Aspirant — Student Review",
    subtitle: "Real CBT practice & exam-day confidence",
    src: "/studentreview1_video.mp4#t=0.001",
    wash: "from-violet-500 via-purple-600 to-indigo-600",
  },
  {
    id: "student-video-2",
    title: "Batch Student — Score & Rank Review",
    subtitle: "Analytics & all-India rank tracking",
    src: "/studentreview2_video.mp4#t=0.001",
    wash: "from-blue-500 via-indigo-500 to-violet-600",
  },
];

const reviews = [
  {
    title: "Flexibility for Busy Schedules",
    body: "As a full-time student with evening coaching, I needed something I could open between classes. These mocks let me practice at my own pace without losing the exam feel.",
    name: "Rachel L.",
    tone: "bg-violet-100 text-violet-700",
  },
  {
    title: "It feels like the real CBT",
    body: "The timer, the palette, the way you move between sections — my first official attempt felt familiar. That alone was worth switching our practice to this.",
    name: "Aditya K.",
    tone: "bg-sky-100 text-sky-700",
  },
  {
    title: "All-India rank, finally clear",
    body: "I used to guess where I stood. Seeing a rank against students from other institutes told me which chapters were actually behind, not just which ones I disliked.",
    name: "Sana Q.",
    tone: "bg-amber-100 text-amber-800",
  },
  {
    title: "Analytics my teacher could use",
    body: "Question-wise time and accuracy meant our faculty stopped re-teaching the whole chapter. We fixed the five questions I kept missing.",
    name: "Ishaan V.",
    tone: "bg-emerald-100 text-emerald-800",
  },
  {
    title: "Section tests before full mocks",
    body: "I was not ready for a three-hour paper in week one. Section-wise tests let me build up, then the full-length series felt possible.",
    name: "Neha P.",
    tone: "bg-rose-100 text-rose-700",
  },
  {
    title: "Mentors who sat the exam",
    body: "The sessions with university students were specific. They talked about choice order and silly mistakes, not generic motivation.",
    name: "Kabir S.",
    tone: "bg-indigo-100 text-indigo-700",
  },
  {
    title: "Our batch could start immediately",
    body: "No one asked my center for money on day one. We ran a week of mocks, parents saw the reports, and then we continued.",
    name: "Aisha R.",
    tone: "bg-fuchsia-100 text-fuchsia-700",
  },
  {
    title: "Support that picked up",
    body: "A login failed on a Sunday test. Someone on chat had the batch back in before the reading time ended. That is the part my parents still mention.",
    name: "Dev M.",
    tone: "bg-teal-100 text-teal-800",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function StudentTestimonials() {
  const reduce = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  function scroll(direction: number) {
    scroller.current?.scrollBy({ left: direction * 320, behavior: "smooth" });
  }

  return (
    <section
      id="students"
      className="relative scroll-mt-24 overflow-hidden bg-[#F6F4FB] py-20 md:py-28"
      aria-labelledby="students-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-violet-300/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-blue-300/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-end justify-between gap-4">
          <Reveal>
            <h2
              id="students-heading"
              className="text-4xl font-extrabold tracking-tight text-[#14142B] sm:text-5xl"
            >
              Hear Directly From Students
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-500 sm:text-lg">
              A few words from students preparing for CUET.
            </p>
          </Reveal>
          <div className="hidden shrink-0 gap-2 sm:flex">
            <button
              type="button"
              aria-label="Previous reviews"
              onClick={() => scroll(-1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-[#E7E3F4] bg-white text-slate-700 shadow-sm transition hover:border-violet-200 hover:text-violet-700"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next reviews"
              onClick={() => scroll(1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-[#E7E3F4] bg-white text-slate-700 shadow-sm transition hover:border-violet-200 hover:text-violet-700"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <motion.div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6"
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          >
            {studentVideos.map((video) => (
              <motion.div
                key={video.id}
                className="mx-auto w-full max-w-[300px] sm:max-w-none"
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
                }}
              >
                <TestimonialVideoCard
                  item={video}
                  isActive={activeVideoId === video.id}
                  onSelect={() => setActiveVideoId(video.id)}
                  onDeactivate={() => setActiveVideoId((curr) => (curr === video.id ? null : curr))}
                  ctaLabel="Watch review"
                  ariaRoleLabel="Student review video"
                />
              </motion.div>
            ))}
          </motion.div>

          <div className="relative min-w-0 lg:col-span-6">
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#F6F4FB] to-transparent" />
            <motion.div
              ref={scroller}
              className="no-scrollbar grid snap-x snap-mandatory auto-cols-[minmax(82vw,1fr)] grid-flow-col grid-rows-1 gap-4 overflow-x-auto pb-2 sm:auto-cols-[minmax(240px,1fr)] sm:grid-rows-2"
              initial={reduce ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
            >
              {reviews.map((review) => (
                <motion.article
                  key={review.name}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
                  }}
                  className="flex snap-start flex-col rounded-[22px] border border-white bg-white p-5 shadow-[0_14px_36px_rgba(30,27,75,0.06)]"
                >
                  <div className="flex gap-1 text-[#F5B301]" aria-label="5 star rating">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <h3 className="mt-3 text-sm font-bold leading-snug tracking-tight text-[#14142B] sm:text-base">
                    {review.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
                    {review.body}
                  </p>
                  <div className="mt-4 flex items-center gap-2.5">
                    <span
                      className={`grid h-8 w-8 place-items-center rounded-full text-xs font-bold ${review.tone}`}
                    >
                      {initials(review.name)}
                    </span>
                    <span className="text-xs font-semibold text-slate-800 sm:text-sm">
                      {review.name}
                    </span>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}
