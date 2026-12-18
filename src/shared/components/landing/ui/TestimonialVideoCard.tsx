import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

export type TestimonialVideoItem = {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  wash: string;
};

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

/**
 * Shared testimonial video card with lazy metadata preloading, auto-pause on
 * offscreen scroll, and single-active-video coordination.
 */
export function TestimonialVideoCard({
  item,
  isActive,
  onSelect,
  onDeactivate,
  ctaLabel = "Watch story",
  ariaRoleLabel = "Testimonial video",
}: {
  item: TestimonialVideoItem;
  isActive: boolean;
  onSelect: () => void;
  onDeactivate: () => void;
  ctaLabel?: string;
  ariaRoleLabel?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isActiveRef = useRef(isActive);
  const onDeactivateRef = useRef(onDeactivate);
  const [ready, setReady] = useState(false);
  const [isLandscape, setIsLandscape] = useState(false);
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
          className={`absolute inset-0 bg-gradient-to-br ${item.wash} transition-opacity duration-500 ${
            ready ? "opacity-0" : "opacity-90"
          }`}
        />

        <video
          ref={videoRef}
          src={item.src}
          width={478}
          height={850}
          playsInline
          preload="none"
          controls={isActive}
          onLoadedMetadata={(e) => {
            const v = e.currentTarget;
            if (v.videoWidth > 0 && v.videoHeight > 0) {
              setIsLandscape(v.videoWidth > v.videoHeight);
            }
            const formatted = formatDuration(v.duration);
            if (formatted) setDurationLabel(formatted);
          }}
          onLoadedData={() => setReady(true)}
          onEnded={() => {
            if (videoRef.current) videoRef.current.currentTime = 0.001;
            onDeactivate();
          }}
          className={`relative z-10 h-full w-full ${isLandscape ? "object-contain" : "object-cover"}`}
          aria-label={`${ariaRoleLabel}: ${item.title}`}
        />

        {!isActive && (
          <button
            type="button"
            onClick={handlePlayClick}
            aria-label={`Play testimonial: ${item.title}`}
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
              {ctaLabel}
            </span>
          </button>
        )}
      </div>

      <div className="px-5 py-4">
        <p className="text-sm font-bold tracking-tight text-[#14142B] sm:text-[15px]">
          {item.title}
        </p>
        <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{item.subtitle}</p>
      </div>
    </article>
  );
}
