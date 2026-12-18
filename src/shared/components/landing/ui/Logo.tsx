export function Logo({ className = "" }: { className?: string }) {
  return (
    <a
      href="#home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="PrepareKaro home"
    >
      <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-white p-1 shadow-md shadow-indigo-500/15 ring-1 ring-slate-200/80 transition-transform duration-300 group-hover:scale-105">
        <img
          src="/PrepareKaro-logo.png"
          alt="PrepareKaro logo"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="text-[1.15rem] font-extrabold tracking-tight text-[#14142B]">
        Prepare<span className="text-[#2F6BFF]">Karo</span>
      </span>
    </a>
  );
}
