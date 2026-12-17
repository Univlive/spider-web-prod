import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@shared/components/landing/ui/Logo";
import { MagneticButton } from "@shared/components/landing/ui/MagneticButton";

const links = [
  { href: "#home", label: "Home" },
  { href: "#courses", label: "Our Courses" },
  { href: "#contact", label: "Contact Us" },
  { href: "#pricing", label: "Pricing" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <motion.header
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className="border-b transition-shadow duration-500"
        style={{
          background: "rgba(255,255,255,0.72)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          borderColor: "rgba(231, 227, 244, 0.9)",
          boxShadow: scrolled ? "0 10px 40px rgba(20,20,43,0.06)" : "none",
        }}
      >
        <nav
          className="mx-auto grid h-[4.25rem] max-w-7xl grid-cols-[1fr_auto] items-center px-5 md:grid-cols-[1fr_auto_1fr] md:px-8"
          aria-label="Main navigation"
        >
          <Logo />

          <ul className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative py-1 transition-colors hover:text-slate-950"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#2F6BFF] transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-end gap-2">
            <MagneticButton
              href="#get-started"
              className="hidden cursor-pointer items-center rounded-full bg-[#2F6BFF] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(47,107,255,0.35)] md:inline-flex"
            >
              Get Started
            </MagneticButton>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-800 md:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#E7E3F4] md:hidden"
            >
              <ul className="flex flex-col gap-1 px-5 py-4">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li className="pt-1">
                  <a
                    href="#get-started"
                    onClick={() => setOpen(false)}
                    className="block rounded-xl bg-[#2F6BFF] px-3 py-3 text-center text-sm font-semibold text-white"
                  >
                    Get Started
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
