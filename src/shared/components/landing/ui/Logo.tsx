export function Logo({ className = "" }: { className?: string }) {
  return (
    <a
      href="#home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="Univ home"
    >
      <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-[#2F6BFF] to-[#7C3AED] text-[15px] font-extrabold text-white shadow-lg shadow-indigo-500/25">
        U
        <span className="pointer-events-none absolute inset-0 bg-white/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </span>
      <span className="text-[1.15rem] font-extrabold tracking-tight text-[#14142B]">Univ</span>
    </a>
  );
}
