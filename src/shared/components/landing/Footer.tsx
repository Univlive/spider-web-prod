import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Logo } from "@shared/components/landing/ui/Logo";
import { MagneticButton } from "@shared/components/landing/ui/MagneticButton";

type FooterLinkItem = { label: string; href: string; isRoute?: boolean };

const quick: FooterLinkItem[] = [
  { href: "#courses", label: "Our Courses" },
  { href: "#teachers", label: "About Us" },
  { href: "#teachers", label: "Our Mentors" },
];

const more: FooterLinkItem[] = [
  { href: "#students", label: "Testimonials" },
  { href: "/privacy", label: "Privacy Policy", isRoute: true },
  { href: "/terms", label: "Terms of Service", isRoute: true },
  { href: "/contact", label: "Contact", isRoute: true },
];

export function Footer() {
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState("");

  function subscribe(e: FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      setJoined(false);
      return;
    }
    setError("");
    setJoined(true);
  }

  return (
    <footer className="relative overflow-hidden bg-[#F6F4FB] px-5 pb-10 pt-6 md:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-violet-300/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-blue-300/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        <motion.section
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          aria-labelledby="bottom-cta-heading"
        >
          <div className="relative hidden aspect-[16/9] w-full overflow-hidden rounded-[32px] border border-white/80 shadow-[0_26px_70px_-20px_rgba(30,27,75,0.2)] md:block">
            <h2 id="bottom-cta-heading" className="sr-only">
              Start Your Learning Journey Today
            </h2>
            <img
              src="/Bottom_Group.jpeg"
              alt="Start Your Learning Journey Today — 1K+ Mentors on faculty desks, Best for CUET, All-India ranks"
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <a
              href="#contact"
              aria-label="Start Learning Now"
              className="absolute left-[33.4%] top-[42.6%] h-[7.6%] w-[16.9%] rounded-full transition duration-200 hover:bg-white/10 hover:ring-4 hover:ring-violet-400/35 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2F6BFF]"
            />
            <a
              href="#courses"
              aria-label="Explore Our Courses"
              className="absolute left-[51.2%] top-[42.6%] h-[7.6%] w-[15.7%] rounded-full transition duration-200 hover:bg-violet-500/10 hover:ring-4 hover:ring-violet-400/35 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2F6BFF]"
            />
          </div>

          <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-[radial-gradient(120%_90%_at_50%_0%,#f5f3ff_0%,#ddd6fe_46%,#d5c8fe_100%)] px-5 pb-0 pt-10 text-center shadow-[0_22px_50px_-18px_rgba(30,27,75,0.18)] md:hidden">
            <h2 className="relative mx-auto max-w-sm text-3xl font-extrabold tracking-tight text-[#14142B]">
              Start Your Learning Journey Today
            </h2>
            <p className="relative mx-auto mt-3 max-w-xs text-sm leading-relaxed text-slate-600">
              Ready to unlock your potential? Bring exam-day practice to your center and start
              learning with your next batch.
            </p>
            <div className="relative mt-6 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
              <MagneticButton
                href="#contact"
                className="inline-flex w-full max-w-[240px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#14142B] px-5 py-3 text-sm font-semibold text-white shadow-lg"
              >
                Start Learning Now
                <ArrowRight size={16} />
              </MagneticButton>
              <MagneticButton
                href="#courses"
                strength={0.22}
                className="inline-flex w-full max-w-[240px] cursor-pointer items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-md"
              >
                Explore Our Courses
              </MagneticButton>
            </div>

            <div className="relative -mx-5 mt-6 aspect-[16/7.0] overflow-hidden">
              <img
                src="/Bottom_Group.jpeg"
                alt="Students learning together with laptops and tablets"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                className="absolute bottom-0 left-1/2 h-auto w-[168%] max-w-none -translate-x-1/2"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#d8cefe] via-[#d8cefe]/55 to-transparent"
              />
            </div>
          </div>
        </motion.section>

        <div className="mt-12 grid gap-10 border-t border-[#E7E3F4] pt-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
              Together, we help coaching centers make a real impact on the students they teach.
            </p>
            <form
              onSubmit={subscribe}
              className="mt-6 flex max-w-md flex-col gap-2 sm:flex-row"
              noValidate
            >
              <label htmlFor="newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                  setJoined(false);
                }}
                placeholder="Enter your email address"
                className="w-full rounded-full border border-[#E7E3F4] bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#2F6BFF] focus:ring-4 focus:ring-[#2F6BFF]/10"
              />
              <button
                type="submit"
                className="rounded-full bg-[#14142B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Subscribe
              </button>
            </form>
            {error ? <p className="mt-2 text-xs font-medium text-rose-500">{error}</p> : null}
            {joined ? (
              <p className="mt-2 text-xs font-medium text-emerald-600">You&apos;re on the list.</p>
            ) : null}
          </div>

          <FooterColumn title="Quick Links" links={quick} />
          <FooterColumn title="More" links={more} />
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E7E3F4] pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} PrepareKaro. CUET test series for coaching centers.</p>
          <p>Built for faculty, batches, and the students they send forward.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: FooterLinkItem[] }) {
  return (
    <div>
      <h3 className="text-sm font-bold text-[#14142B]">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            {link.isRoute ? (
              <Link
                to={link.href}
                className="text-sm text-slate-500 transition hover:text-slate-900"
              >
                {link.label}
              </Link>
            ) : (
              <a
                href={link.href}
                className="text-sm text-slate-500 transition hover:text-slate-900"
              >
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
