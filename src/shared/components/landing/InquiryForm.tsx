import { useState, type FormEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { MagneticButton } from "@shared/components/landing/ui/MagneticButton";

type Fields = {
  name: string;
  email: string;
  phone: string;
  institution: string;
  message: string;
};

const empty: Fields = { name: "", email: "", phone: "", institution: "", message: "" };

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[15px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#2F6BFF] focus:ring-4 focus:ring-[#2F6BFF]/10";

function validate(values: Fields) {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (!values.name.trim()) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  const digits = values.phone.replace(/\D/g, "");
  const local = digits.length > 10 && digits.startsWith("91") ? digits.slice(2) : digits;
  if (local.length !== 10) errors.phone = "Enter a 10-digit mobile number.";
  if (!values.institution.trim()) errors.institution = "Add your institution or coaching center.";
  return errors;
}

export function InquiryForm() {
  const reduce = useReducedMotion();
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [sent, setSent] = useState(false);

  function update(key: keyof Fields, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setSubmitError("");
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = {
      name: values.name.trim(),
      coaching: values.institution.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      exam: values.message.trim() || "General Enquiry",
    };

    const apiBase = (import.meta.env.VITE_MONKEY_KING_API_URL || "").replace(/\/+$/, "");

    setSubmitting(true);
    setSubmitError("");
    try {
      const emailPromise = fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (apiBase) {
        void fetch(`${apiBase}/api/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }).catch(() => {});
      }

      const res = await emailPromise;
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Failed to send interest form");
      }
      setSent(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "";
      setSubmitError(
        msg || "Could not submit right now. Please try again or reach us via Contact Us."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <motion.div
      id="contact"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-28"
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={reduce ? undefined : { duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="rounded-[28px] border border-white/80 bg-white/80 p-6 shadow-[0_30px_80px_-24px_rgba(30,27,75,0.28)] backdrop-blur-xl sm:p-8"
      >
        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex min-h-[420px] flex-col items-center justify-center text-center"
          >
            <span className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
              <Check size={26} strokeWidth={2.4} />
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Interest received
            </h2>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-500">
              Thanks, {values.name.split(" ")[0]}. We&apos;ll reach out to {values.institution}{" "}
              shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setValues(empty);
              }}
              className="mt-6 text-sm font-semibold text-[#2F6BFF]"
            >
              Send another note
            </button>
          </motion.div>
        ) : (
          <>
            <h2 className="text-[1.35rem] font-bold tracking-tight text-slate-900">
              Interested in Our Platform?
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
              Tell us about your institution and we&apos;ll get in touch with you.
            </p>

            <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
              <Field label="Full Name" htmlFor="full-name" error={errors.name}>
                <input
                  id="full-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  className={inputClass}
                  value={values.name}
                  onChange={(e) => update("name", e.target.value)}
                />
              </Field>

              <Field label="Email Address" htmlFor="email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="your@email.com"
                  className={inputClass}
                  value={values.email}
                  onChange={(e) => update("email", e.target.value)}
                />
              </Field>

              <Field label="Phone Number" htmlFor="phone" error={errors.phone}>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91 XXXXXXXXXX"
                  className={inputClass}
                  value={values.phone}
                  onChange={(e) => update("phone", e.target.value)}
                />
              </Field>

              <Field
                label="Institution / Coaching Center"
                htmlFor="institution"
                error={errors.institution}
              >
                <input
                  id="institution"
                  name="institution"
                  autoComplete="organization"
                  placeholder="Your institution name"
                  className={inputClass}
                  value={values.institution}
                  onChange={(e) => update("institution", e.target.value)}
                />
              </Field>

              <Field label="Message" htmlFor="message" error={errors.message}>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your requirements..."
                  className={`${inputClass} min-h-[112px] resize-y`}
                  value={values.message}
                  onChange={(e) => update("message", e.target.value)}
                />
              </Field>

              {submitError ? (
                <p className="text-xs font-medium text-rose-500">{submitError}</p>
              ) : null}

              <MagneticButton
                type="submit"
                disabled={submitting}
                strength={0.08}
                className="mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2F6BFF] py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_30px_rgba(47,107,255,0.35)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? "Submitting..." : "Submit Interest"}
                <ArrowRight size={16} />
              </MagneticButton>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-800">
        {label}
      </label>
      {children}
      {error ? <p className="mt-1.5 text-xs font-medium text-rose-500">{error}</p> : null}
    </div>
  );
}
