import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

type Pulse = {
  x: number;
  y: number;
  dir: 0 | 1 | 2 | 3; // 0: right, 1: down, 2: left, 3: up
  speed: number;
  length: number;
  alpha: number;
  hue: "blue" | "indigo";
  life: number;
  maxLife: number;
};

const DIR_DX = [1, 0, -1, 0] as const;
const DIR_DY = [0, 1, 0, -1] as const;

/**
 * Non-intrusive, domain-aligned "AI Exam Engine" background layer:
 * 1) Cursor-reactive blueprint dot/line grid (HTML5 Canvas)
 * 2) Sparse orthogonal neural data pulses along grid traces
 * 3) Subtle AI OCR horizontal sweep beam
 * 4) Edge-anchored scroll-parallax micro-telemetry accents (OMR grid, fiducials, arcs)
 */
export function TechBackground() {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll();
  const omrParallaxY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const arcParallaxY = useTransform(scrollYProgress, [0, 1], [-40, 110]);
  const traceParallaxY = useTransform(scrollYProgress, [0, 1], [60, -90]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isCoarsePointer =
      window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let gridStep = width < 768 ? 64 : 44;

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      active: false,
      strength: 0,
    };

    const pulses: Pulse[] = [];

    function spawnPulse(): Pulse {
      const cols = Math.max(2, Math.floor(width / gridStep));
      const rows = Math.max(2, Math.floor(height / gridStep));
      const dir = Math.floor(Math.random() * 4) as 0 | 1 | 2 | 3;

      let col = Math.floor(Math.random() * cols);
      let row = Math.floor(Math.random() * rows);
      if (dir === 0) col = 0;
      else if (dir === 2) col = cols;
      else if (dir === 1) row = 0;
      else row = rows;

      return {
        x: col * gridStep,
        y: row * gridStep,
        dir,
        speed: (width < 768 ? 1.15 : 1.45) + Math.random() * 0.9,
        length: 52 + Math.random() * 58,
        alpha: 0.14 + Math.random() * 0.08,
        hue: Math.random() > 0.42 ? "blue" : "indigo",
        life: 0,
        maxLife: 240 + Math.random() * 240,
      };
    }

    function resize() {
      if (!canvas || !ctx) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      gridStep = width < 768 ? 64 : 44;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawStaticGrid() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      // Architectural hairline blueprint grid
      ctx.strokeStyle = "rgba(8, 24, 58, 0.045)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += gridStep) {
        const crispX = x + 0.5;
        ctx.moveTo(crispX, 0);
        ctx.lineTo(crispX, height);
      }
      for (let y = 0; y <= height; y += gridStep) {
        const crispY = y + 0.5;
        ctx.moveTo(0, crispY);
        ctx.lineTo(width, crispY);
      }
      ctx.stroke();

      // Subtle indigo node dots at intersections
      ctx.fillStyle = "rgba(79, 70, 229, 0.11)";
      for (let x = 0; x <= width; x += gridStep) {
        for (let y = 0; y <= height; y += gridStep) {
          ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
        }
      }
    }

    resize();

    if (reduceMotion) {
      const handleStaticResize = () => {
        resize();
        drawStaticGrid();
      };
      drawStaticGrid();
      window.addEventListener("resize", handleStaticResize);
      return () => {
        window.removeEventListener("resize", handleStaticResize);
      };
    }

    const maxPulses = width < 768 ? 3 : 6;
    for (let i = 0; i < maxPulses; i++) {
      pulses.push(spawnPulse());
    }

    function onMouseMove(e: MouseEvent) {
      if (isCoarsePointer) return;
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      if (!pointer.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }
      pointer.active = true;
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    if (!isCoarsePointer) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      document.addEventListener("mouseleave", onPointerLeave);
      window.addEventListener("blur", onPointerLeave);
    }
    window.addEventListener("resize", resize);

    let rafId = 0;
    const spotlightRadius = 240;

    function frame() {
      if (!ctx) return;
      drawStaticGrid();

      // Smooth cursor spotlight follow
      const targetStrength = pointer.active ? 1 : 0;
      pointer.strength += (targetStrength - pointer.strength) * 0.08;
      if (pointer.active) {
        pointer.x += (pointer.targetX - pointer.x) * 0.16;
        pointer.y += (pointer.targetY - pointer.y) * 0.16;
      }

      // 1) Cursor-reactive blueprint illumination
      if (!isCoarsePointer && pointer.strength > 0.01) {
        const px = pointer.x;
        const py = pointer.y;
        const s = pointer.strength;

        // Soft ambient radar wash
        const wash = ctx.createRadialGradient(px, py, 0, px, py, spotlightRadius);
        wash.addColorStop(0, `rgba(0, 102, 255, ${0.075 * s})`);
        wash.addColorStop(0.45, `rgba(79, 70, 229, ${0.04 * s})`);
        wash.addColorStop(1, "rgba(0, 102, 255, 0)");
        ctx.fillStyle = wash;
        ctx.fillRect(
          px - spotlightRadius,
          py - spotlightRadius,
          spotlightRadius * 2,
          spotlightRadius * 2
        );

        const minCol = Math.max(0, Math.floor((px - spotlightRadius) / gridStep));
        const maxCol = Math.min(
          Math.ceil(width / gridStep),
          Math.ceil((px + spotlightRadius) / gridStep)
        );
        const minRow = Math.max(0, Math.floor((py - spotlightRadius) / gridStep));
        const maxRow = Math.min(
          Math.ceil(height / gridStep),
          Math.ceil((py + spotlightRadius) / gridStep)
        );

        // Highlight nearby grid lines and intersections
        for (let c = minCol; c <= maxCol; c++) {
          const x = c * gridStep;
          for (let r = minRow; r <= maxRow; r++) {
            const y = r * gridStep;
            const dist = Math.hypot(x - px, y - py);
            if (dist >= spotlightRadius) continue;

            const falloff = Math.pow(1 - dist / spotlightRadius, 1.8) * s;

            // Illuminated intersection dot
            ctx.fillStyle = `rgba(0, 102, 255, ${0.28 * falloff})`;
            ctx.beginPath();
            ctx.arc(x, y, 1.6 + falloff * 1.1, 0, Math.PI * 2);
            ctx.fill();

            // Micro crosshair ticks close to cursor center
            if (falloff > 0.42) {
              const arm = 4.5 * falloff;
              ctx.strokeStyle = `rgba(79, 70, 229, ${0.24 * falloff})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(x - arm, y);
              ctx.lineTo(x + arm, y);
              ctx.moveTo(x, y - arm);
              ctx.lineTo(x, y + arm);
              ctx.stroke();
            }
          }
        }
      }

      // 2) Neural data pulses traveling orthogonally along grid lines
      const targetPulseCount = width < 768 ? 3 : 6;
      while (pulses.length < targetPulseCount) pulses.push(spawnPulse());
      if (pulses.length > targetPulseCount) pulses.length = targetPulseCount;

      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        const prevX = p.x;
        const prevY = p.y;
        const dx = DIR_DX[p.dir];
        const dy = DIR_DY[p.dir];

        p.x += dx * p.speed;
        p.y += dy * p.speed;
        p.life += 1;

        // Occasional orthogonal circuit turn when crossing a grid intersection
        if (dx !== 0) {
          const prevCell = Math.floor(prevX / gridStep);
          const nextCell = Math.floor(p.x / gridStep);
          if (prevCell !== nextCell && Math.random() < 0.16) {
            p.x = Math.round(p.x / gridStep) * gridStep;
            p.dir = Math.random() > 0.5 ? 1 : 3;
          }
        } else {
          const prevCell = Math.floor(prevY / gridStep);
          const nextCell = Math.floor(p.y / gridStep);
          if (prevCell !== nextCell && Math.random() < 0.16) {
            p.y = Math.round(p.y / gridStep) * gridStep;
            p.dir = Math.random() > 0.5 ? 0 : 2;
          }
        }

        const fadeIn = Math.min(1, p.life / 24);
        const fadeOut = Math.min(1, (p.maxLife - p.life) / 30);
        const alpha = p.alpha * Math.max(0, Math.min(fadeIn, fadeOut));

        if (
          p.life >= p.maxLife ||
          p.x < -p.length ||
          p.x > width + p.length ||
          p.y < -p.length ||
          p.y > height + p.length
        ) {
          pulses[i] = spawnPulse();
          continue;
        }

        const tailX = p.x - DIR_DX[p.dir] * p.length;
        const tailY = p.y - DIR_DY[p.dir] * p.length;
        const rgb = p.hue === "blue" ? "0, 102, 255" : "79, 70, 229";

        const grad = ctx.createLinearGradient(tailX, tailY, p.x, p.y);
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(0.7, `rgba(${rgb}, ${alpha * 0.55})`);
        grad.addColorStop(1, `rgba(${rgb}, ${alpha})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tailX + 0.5, tailY + 0.5);
        ctx.lineTo(p.x + 0.5, p.y + 0.5);
        ctx.stroke();

        ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.28, alpha * 1.45)})`;
        ctx.beginPath();
        ctx.arc(p.x + 0.5, p.y + 0.5, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(frame);
    }

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      if (!isCoarsePointer) {
        window.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseleave", onPointerLeave);
        window.removeEventListener("blur", onPointerLeave);
      }
    };
  }, [reduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
    >
      {/* Layer 1 & 2: Cursor-reactive blueprint grid + neural data pulses */}
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Layer 3: Subtle AI OCR scan beam */}
      {!reduceMotion && (
        <div className="tech-ocr-beam absolute inset-x-0 top-0 h-28">
          <div className="h-full w-full bg-gradient-to-b from-transparent via-[#0066FF]/[0.035] to-[#4F46E5]/[0.08]" />
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#0066FF]/25 to-transparent" />
        </div>
      )}

      {/* Layer 4: Edge-anchored micro-telemetry accents with scroll parallax */}
      <motion.div
        style={reduceMotion ? undefined : { y: omrParallaxY }}
        className="absolute left-5 top-28 hidden opacity-[0.14] xl:block"
      >
        <svg width="112" height="128" viewBox="0 0 112 128" fill="none">
          <rect
            x="0.5"
            y="0.5"
            width="111"
            height="127"
            rx="12"
            stroke="#08183A"
            strokeDasharray="4 4"
          />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3].map((col) => {
              const filled = (row === 1 && col === 2) || (row === 3 && col === 1);
              return (
                <circle
                  key={`${row}-${col}`}
                  cx={22 + col * 22}
                  cy={28 + row * 22}
                  r={6}
                  fill={filled ? "#0066FF" : "none"}
                  fillOpacity={filled ? 0.55 : 0}
                  stroke={filled ? "#0066FF" : "#08183A"}
                  strokeWidth="1.2"
                />
              );
            })
          )}
          <path d="M10 14H24M10 14V20" stroke="#4F46E5" strokeWidth="1.2" />
        </svg>
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: arcParallaxY }}
        className="absolute right-6 top-1/3 hidden opacity-[0.15] xl:block"
      >
        <svg width="136" height="136" viewBox="0 0 136 136" fill="none">
          <circle cx="68" cy="68" r="56" stroke="#4F46E5" strokeWidth="1" strokeDasharray="3 7" />
          <path
            d="M24 68A44 44 0 0 1 112 68"
            stroke="#0066FF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path d="M68 4V14M68 122V132M4 68H14M122 68H132" stroke="#08183A" strokeWidth="1.2" />
          <path d="M63 68H73M68 63V73" stroke="#0066FF" strokeWidth="1.2" />
        </svg>
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: traceParallaxY }}
        className="absolute bottom-24 left-8 hidden opacity-[0.13] xl:block"
      >
        <svg width="144" height="84" viewBox="0 0 144 84" fill="none">
          <path
            d="M6 68H44L62 42H106L122 18H138"
            stroke="#0066FF"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M6 26H32L48 54H88" stroke="#4F46E5" strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="44" cy="68" r="3" fill="#0066FF" />
          <circle cx="106" cy="42" r="3" fill="#4F46E5" />
          <circle cx="138" cy="18" r="3.5" stroke="#08183A" strokeWidth="1.2" />
          <path d="M126 66H136M131 61V71" stroke="#08183A" strokeWidth="1.2" />
        </svg>
      </motion.div>
    </div>
  );
}
