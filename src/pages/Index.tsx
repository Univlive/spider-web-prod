import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SEO from "@shared/components/SEO";
import "./preparekaro-landing.css";

const PAGE_TITLE = "CUET Test Series & Live Classes for Coaching Institutes | PrepareKaro";
const PAGE_DESCRIPTION =
  "Get 100 CUET mocks (20 per subject across English, 3 Domains and GAT), topic-wise tests, custom tests and live classes on your own coaching platform. ₹399 per student. Pay after setup.";

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://preparekaro.in/#organization",
      name: "PrepareKaro",
      url: "https://preparekaro.in/",
      logo: "https://preparekaro.in/assets/preparekaro.png",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        url: "https://preparekaro.in/#support",
        telephone: "+919625394589",
        email: "kushagra@preparekaro.in",
        areaServed: "IN",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://preparekaro.in/#website",
      url: "https://preparekaro.in/",
      name: "PrepareKaro",
      inLanguage: "en-IN",
      publisher: { "@id": "https://preparekaro.in/#organization" },
    },
    {
      "@type": "WebPage",
      "@id": "https://preparekaro.in/#page",
      url: "https://preparekaro.in/",
      name: "CUET Test Series & Live Classes for Coaching Institutes | PrepareKaro",
      description: PAGE_DESCRIPTION,
      isPartOf: { "@id": "https://preparekaro.in/#website" },
      inLanguage: "en-IN",
      mainEntity: { "@id": "https://preparekaro.in/#series" },
      hasPart: { "@id": "https://preparekaro.in/#faq" },
    },
    {
      "@type": "Product",
      "@id": "https://preparekaro.in/#series",
      name: "PrepareKaro CUET Test Series — Growth Plan",
      description:
        "You get 100 full-length mock tests (20 per subject including English, 3 Domains & GAT), topic-wise tests and as many custom tests as you need. Students take tests and join live classes on a platform with your coaching centre’s name and logo. You can check each student’s score and time per question. The full CUET series costs ₹399 per student. Pay after setup.",
      category: "CUET online test series",
      brand: { "@id": "https://preparekaro.in/#organization" },
      image: "https://preparekaro.in/assets/preparekaro.png",
      offers: {
        "@type": "Offer",
        url: "https://preparekaro.in/#pricing",
        price: "399.00",
        priceCurrency: "INR",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "399.00",
          priceCurrency: "INR",
          unitText: "student",
        },
        seller: { "@id": "https://preparekaro.in/#organization" },
        eligibleRegion: "IN",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://preparekaro.in/#faq",
      inLanguage: "en-IN",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is included in the CUET test series?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You get 100 full-length mock tests (20 per subject including English, 3 Domains & GAT), topic-wise tests and as many custom tests as you need. Students take tests and join live classes on a platform with your coaching centre’s name and logo. You can check each student’s score and time per question.",
          },
        },
        {
          "@type": "Question",
          name: "How do I make a test from my own notes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Select “Watch demo” under Unlimited custom mock tests to see how a teacher turns a paragraph into a practice question.",
          },
        },
        {
          "@type": "Question",
          name: "What if we don’t have a teacher for a subject?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "PrepareKaro’s in-house teachers will teach that subject live on your coaching centre’s website. Students join the class on a platform that carries your name and logo.",
          },
        },
        {
          "@type": "Question",
          name: "How much does it cost and when do I pay?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The full CUET series costs ₹399 per student. Pay after setup. There is no setup fee.",
          },
        },
        {
          "@type": "Question",
          name: "Can I see the student interface before I sign up?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Choose a stream to preview the student interface with sample questions. This is not a full mock test.",
          },
        },
        {
          "@type": "Question",
          name: "How do I get started?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Enter your coaching centre’s name and your contact details in the form. Select “Request Demo” so our team can contact you to arrange a demo.",
          },
        },
      ],
    },
  ],
};

const PARTNERS = [
  { src: "/assets/partners/1.webp", name: "Parmeet Singh Classes", className: undefined },
  { src: "/assets/partners/2.webp", name: "CA Neha’s Economics Classes", className: undefined },
  { src: "/assets/partners/3.webp", name: "Adhyayanam Academy", className: "academy" },
  { src: "/assets/partners/srt.webp", name: "SRT Coaching", className: undefined },
  { src: "/assets/partners/4.webp", name: "Aryans Institute of Education", className: undefined },
  { src: "/assets/partners/5.webp", name: "Saify Education Academy", className: undefined },
  { src: "/assets/partners/6.webp", name: "Rajshree Tutorials", className: undefined },
  { src: "/assets/partners/7.webp", name: "Map Gurukul", className: undefined },
  { src: "/assets/partners/8.webp", name: "HumanitiesPro", className: undefined },
  { src: "/assets/partners/9.webp", name: "Commerce Brothers", className: undefined },
] as const;

const TEACHER_VIDEOS = [
  {
    id: "teacher1",
    label: "Play Parmeet Singh Classes video",
    poster: "/assets/stories/teacher1.webp",
    time: "1:07",
    title: "Parmeet Singh Classes",
    description: "How automated checking saves teachers time",
  },
  {
    id: "teacher2",
    label: "Play Humanities faculty video",
    poster: "/assets/stories/teacher2.webp",
    time: "0:25",
    title: "Humanities faculty",
    description: "Practising time management with digital tests",
  },
  {
    id: "teacher3",
    label: "Play Mathematics faculty video",
    poster: "/assets/stories/teacher3.webp",
    time: "0:26",
    title: "Mathematics faculty",
    description: "Running tests under the institute’s name",
  },
  {
    id: "teacher4",
    label: "Play Partner institute video",
    poster: "/assets/stories/teacher4.webp",
    time: "1:00",
    title: "Partner institute",
    description: "Setting up a website with PrepareKaro",
  },
] as const;

const STUDENT_VIDEOS = [
  {
    id: "studentreview1",
    label: "Play Harshita video",
    poster: "/assets/stories/studentreview1.webp",
    time: "0:25",
    name: "Harshita",
    meta: "B.Com (Hons.) · University of Delhi",
  },
  {
    id: "studentreview2",
    label: "Play Saanvi video",
    poster: "/assets/stories/studentreview2.webp",
    time: "0:21",
    name: "Saanvi",
    meta: "B.Com (Hons.) · University of Delhi",
  },
] as const;

const WRITTEN_REVIEWS = [
  {
    title: "Pehli baar bhi sab familiar tha",
    quote:
      "Pehli baar CUET dene gaya toh timer, question palette aur section change karna, sab familiar laga. Mocks mein bhi bilkul aise hi practice ki thi.",
    initials: "AK",
    author: "Aditya K.",
    hinglish: true,
  },
  {
    title: "Flexibility for Busy Schedules",
    quote:
      "As a full-time student with evening coaching, I needed something I could open between classes. These mocks let me practice at my own pace without losing the exam feel.",
    initials: "NN",
    author: "Nandani N",
    hinglish: false,
  },
  {
    title: "All-India rank, finally clear",
    quote:
      "I used to guess where I stood. Seeing a rank against students from other institutes told me which chapters were actually behind, not just which ones I disliked.",
    initials: "SQ",
    author: "Sana Q.",
    hinglish: false,
  },
  {
    title: "Bas woh 5 sawaal",
    quote:
      "Report mein har sawaal ka time aur accuracy dikhi. Sirf woh 5 sawaal dobara kiye jo mujhse baar-baar galat ho rahe the. Teacher ko poora chapter phir se nahi padhana pada.",
    initials: "IV",
    author: "Ishaan V.",
    hinglish: true,
  },
  {
    title: "Pehle ek section, phir poora mock",
    quote:
      "Pehle hafte mein teen ghante ka paper dene ke liye main ready nahi thi. Ek-ek section ki practice ki, phir laga ki ab poora mock bhi de sakti hoon.",
    initials: "NP",
    author: "Neha P.",
    hinglish: true,
  },
  {
    title: "Mentors who sat the exam",
    quote:
      "The sessions with university students were specific. They talked about choice order and silly mistakes, not generic motivation.",
    initials: "KS",
    author: "Kabir S.",
    hinglish: false,
  },
  {
    title: "Our batch could start immediately",
    quote:
      "No one asked my center for money on day one. We ran a week of mocks, parents saw the reports, and then we continued.",
    initials: "AR",
    author: "Aisha R.",
    hinglish: false,
  },
  {
    title: "Sunday ko bhi help mili",
    quote:
      "Sunday ke test mein login nahi ho raha tha. Chat pe help mili aur reading time khatam hone se pehle hi poora batch wapas aa gaya. Mere parents aaj bhi us baat ka zikr karte hain.",
    initials: "DM",
    author: "Dev M.",
    hinglish: true,
  },
] as const;

export default function Index() {
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const logoRowRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);
  const demoDialogRef = useRef<HTMLDialogElement>(null);
  const demoVideoRef = useRef<HTMLVideoElement>(null);
  const playerDialogRef = useRef<HTMLDialogElement>(null);
  const playerVideoRef = useRef<HTMLVideoElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuOpenRef = useRef(false);
  menuOpenRef.current = menuOpen;

  const [headerHidden, setHeaderHidden] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const [logosLoaded, setLogosLoaded] = useState(false);
  const [logosOffscreen, setLogosOffscreen] = useState(false);
  const [logosPaused, setLogosPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  const [demoBtnLabel, setDemoBtnLabel] = useState("Play");
  const [playerLabel, setPlayerLabel] = useState("Video testimonial");

  const [reviewNavReady, setReviewNavReady] = useState(false);
  const [prevDisabled, setPrevDisabled] = useState(true);
  const [nextDisabled, setNextDisabled] = useState(false);
  const [reviewCaption, setReviewCaption] = useState("");

  // Set page-level scroll padding & sticky-compatible overflow-x while mounted
  useEffect(() => {
    const prevScrollPadding = document.documentElement.style.scrollPaddingTop;
    const prevHtmlOverflowX = document.documentElement.style.overflowX;
    const prevBodyOverflowX = document.body.style.overflowX;

    document.documentElement.style.scrollPaddingTop = "84px";
    document.documentElement.style.overflowX = "clip";
    document.body.style.overflowX = "clip";

    return () => {
      document.documentElement.style.scrollPaddingTop = prevScrollPadding;
      document.documentElement.style.overflowX = prevHtmlOverflowX;
      document.body.style.overflowX = prevBodyOverflowX;
    };
  }, []);

  // Mobile menu close handlers & scroll-hide header
  useEffect(() => {
    const onDocClick = (event: MouseEvent) => {
      if (menuBtnRef.current && !menuBtnRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpenRef.current) {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    let lastScroll = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      if (y > 68 && Math.abs(y - lastScroll) < 8) return;
      const hide = y > 68 && y > lastScroll && !menuOpenRef.current;
      setHeaderHidden(hide);
      lastScroll = y;
    };

    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Partner marquee: reduced motion, lazy load, and offscreen pause
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mql.matches);
    const onMotionChange = () => setReducedMotion(mql.matches);
    mql.addEventListener("change", onMotionChange);

    const row = logoRowRef.current;
    if (!row || !("IntersectionObserver" in window)) {
      setLogosLoaded(true);
      return () => mql.removeEventListener("change", onMotionChange);
    }

    const loadObs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setLogosLoaded(true);
        loadObs.disconnect();
      },
      { rootMargin: "160px 0px" }
    );
    const offscreenObs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setLogosLoaded(true);
      setLogosOffscreen(!entry.isIntersecting);
    });

    loadObs.observe(row);
    offscreenObs.observe(row);
    return () => {
      mql.removeEventListener("change", onMotionChange);
      loadObs.disconnect();
      offscreenObs.disconnect();
    };
  }, []);

  // Student written reviews measurement & pagination
  const computeReviewPosition = useCallback(() => {
    const reviews = reviewsRef.current;
    if (!reviews || !reviews.firstElementChild) return null;
    const gap = parseFloat(getComputedStyle(reviews).columnGap) || 0;
    const stride = reviews.firstElementChild.getBoundingClientRect().width + gap;
    if (stride <= 0) return null;
    const columns = Math.max(1, Math.round((reviews.clientWidth + gap) / stride));
    const rows = window.matchMedia("(max-width:600px)").matches ? 1 : 2;
    const end = reviews.scrollWidth - reviews.clientWidth;
    const last = reviews.scrollLeft >= end - 1;
    const total = reviews.childElementCount;
    const first = last ? total - columns * rows : Math.round(reviews.scrollLeft / stride) * rows;

    setPrevDisabled(reviews.scrollLeft <= 1);
    setNextDisabled(last);
    const range = rows * columns === 1 ? `${first + 1}` : `${first + 1}–${first + rows * columns}`;
    setReviewCaption(`${range} of ${total} reviews`);
    return { stride, columns, first, rows };
  }, []);

  useEffect(() => {
    setReviewNavReady(true);
    const reviews = reviewsRef.current;
    if (!reviews) return;

    const onScroll = () => {
      computeReviewPosition();
    };
    const onResize = () => {
      computeReviewPosition();
    };

    reviews.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let obs: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      obs = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        computeReviewPosition();
        obs?.disconnect();
      });
      obs.observe(reviews);
    } else {
      computeReviewPosition();
    }

    return () => {
      reviews.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      obs?.disconnect();
    };
  }, [computeReviewPosition]);

  function scrollReviews(direction: -1 | 1) {
    const reviews = reviewsRef.current;
    const pos = computeReviewPosition();
    if (!reviews || !pos) return;
    const { stride, columns, first, rows } = pos;
    reviews.scrollTo({
      left: stride * (first / rows + direction * columns),
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  function openDemoModal() {
    const dialog = demoDialogRef.current;
    const clip = demoVideoRef.current;
    if (!dialog || !clip) return;
    dialog.showModal();
    if (!clip.getAttribute("src")) {
      clip.setAttribute("src", "/assets/stories/paragraph-cbt-fast.mp4");
    }
    clip.currentTime = 0;
    clip.play().catch(() => {
      setDemoBtnLabel("Play");
    });
  }

  function toggleDemoPlayback() {
    const clip = demoVideoRef.current;
    if (!clip) return;
    if (clip.paused) {
      clip.play().catch(() => {
        setDemoBtnLabel("Play");
      });
    } else {
      clip.pause();
    }
  }

  function openTestimonialModal(videoId: string, label: string, poster: string) {
    const dialog = playerDialogRef.current;
    const video = playerVideoRef.current;
    if (!dialog || !video) return;
    setPlayerLabel(label);
    video.poster = poster;
    video.src = `/assets/stories/${videoId}.mp4`;
    dialog.showModal();
    video.play().catch(() => {
      /* viewer can still start playback via native controls */
    });
  }

  function resetPlayerModal() {
    const video = playerVideoRef.current;
    if (!video) return;
    video.pause();
    video.removeAttribute("src");
    video.load();
  }

  async function handleDemoSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = formRef.current;
    if (!form || submitting) return;

    const formData = new FormData(form);
    const fields: Record<string, string> = {};
    for (const [key, raw] of formData.entries()) {
      const val = String(raw).trim();
      fields[key] = val;
      let error = "";
      if (!val) error = "Please fill in this field.";
      if (key === "phone" && !/^(?:\+?91)?\d{10}$/.test(val.replace(/[ ()-]/g, ""))) {
        error = "Enter a 10-digit mobile number.";
      }
      if (key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        error = "Enter a valid email address.";
      }
      const control = form.elements.namedItem(key) as HTMLInputElement | null;
      control?.setCustomValidity(error);
    }

    if (!form.reportValidity()) return;

    setSubmitting(true);
    setStatusMessage("Sending…");

    const payload = {
      coaching: fields.coaching,
      name: fields.name,
      email: fields.email,
      phone: fields.phone,
      exam: "Demo Request",
    };

    try {
      const apiBase = (import.meta.env.VITE_MONKEY_KING_API_URL || "").replace(/\/+$/, "");
      if (apiBase) {
        void fetch(`${apiBase}/api/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }).catch(() => {});
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(25000),
      });
      if (!response.ok) throw new Error("Failed");

      form.reset();
      setStatusMessage("Thanks! We received your demo request.");
    } catch {
      setStatusMessage("Couldn’t send your request. Please try again.");
    } finally {
      setSubmitting(false);
      statusRef.current?.scrollIntoView({ block: "nearest" });
    }
  }

  return (
    <div className="pk-vercel-landing">
      <SEO
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        canonical="https://preparekaro.in/"
        ogImage="https://preparekaro.in/assets/preparekaro.png"
      />
      <Helmet>
        <meta
          name="robots"
          content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1"
        />
        <meta property="og:image:width" content="1094" />
        <meta property="og:image:height" content="320" />
        <meta
          property="og:image:alt"
          content="PrepareKaro — AI-powered learning and test prep for educational institutions"
        />
        <link rel="icon" type="image/png" href="/assets/favicon.png" />
        <link rel="apple-touch-icon" href="/assets/owl.png" />
        <link
          rel="preload"
          href="/assets/fonts/cal-sans-en.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script type="application/ld+json">{JSON.stringify(JSON_LD)}</script>
      </Helmet>

      <svg className="symbols" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <filter id="academy-white" colorInterpolationFilters="sRGB">
          <feColorMatrix values="0.9 0 -4.6 0 1  -1.04 0 -3.1 0 1  -0.8 0 -1.7 0 1  0 0 0 1 0" />
        </filter>
        <symbol id="arrow" viewBox="0 0 24 24">
          <path
            d="M4 12h16m-7-7 7 7-7 7"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </symbol>
      </svg>

      <header
        ref={headerRef}
        className={headerHidden ? "header-hidden" : undefined}
        onFocusCapture={() => setHeaderHidden(false)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setMenuOpen(false);
          }
        }}
      >
        <nav className="wrap" aria-label="Main">
          <a className="brand" href="#home">
            <img
              {...({ fetchpriority: "high" } as Record<string, string>)}
              src="/assets/brand-sm.webp"
              width={480}
              height={140}
              alt="PrepareKaro"
            />
          </a>
          <button
            ref={menuBtnRef}
            type="button"
            className="menu"
            aria-expanded={menuOpen}
            aria-label="Menu"
            aria-controls="navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div id="navigation">
            <a href="#courses">What you get</a>
            <a href="#pricing">Pricing</a>
            <a href="#students">Reviews</a>
            <a href="#faq">FAQs</a>
            <a className="contact-link" href="#support">
              Contact Us
            </a>
            <a href="#contact" className="button primary">
              Request Demo
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section id="home">
          <div className="wrap hero">
            <div className="intro">
              <a className="trust" href="#institutions">
                Trusted by 100+ coaching centres
              </a>
              <h1>
                <span>
                  CUET <i className="exam" />
                  mock tests
                </span>
                <span>
                  &amp; <em>live classes</em> <i className="lecture" />
                </span>
              </h1>
              <p className="tagline">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="m2 12 14-7 14 7-14 7-14-7Z M7 15v8q9 7 18 0v-8 M29 13v9" />
                  <circle cx="29" cy="24" r="1" fill="currentColor" />
                </svg>
                <span className="brand-preview">
                  <svg viewBox="0 0 80 64" fill="none" aria-hidden="true">
                    <rect x="4" y="7" width="66" height="52" rx="9" fill="#c7dbff" />
                    <rect x="4" y="4" width="66" height="52" rx="9" fill="white" stroke="#89b2ff" />
                    <path d="M4 13a9 9 0 0 1 9-9h48a9 9 0 0 1 9 9v4H4Z" fill="#164edb" />
                    <g fill="white">
                      <circle cx="12" cy="10.5" r="1.6" />
                      <circle cx="18" cy="10.5" r="1.6" opacity=".8" />
                      <circle cx="24" cy="10.5" r="1.6" opacity=".6" />
                    </g>
                    <path d="M26 35v8q11 8 22 0v-8" fill="#112563" />
                    <path
                      d="m17 31 20-9 20 9-20 9Z"
                      fill="#2266fa"
                      stroke="white"
                      strokeWidth="1.5"
                    />
                    <path d="M54 32v10" stroke="#164edb" strokeWidth="2" />
                    <circle cx="54" cy="42" r="2" fill="#164edb" />
                    <path
                      d="M68 21q1 10 11 11-10 1-11 11-1-10-11-11 10-1 11-11"
                      fill="#ffb425"
                      stroke="white"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <span>
                    Your own coaching platform <strong>Your name and logo</strong>
                  </span>
                </span>
                <span>
                  Your own coaching platform
                  <br />
                  with <strong>your name and logo</strong>
                </span>
              </p>
              <div className="actions">
                <a href="/cuet-mock-test.html" data-test-link className="button primary">
                  See the CUET exam-center screen{" "}
                  <svg aria-hidden="true">
                    <use href="#arrow" />
                  </svg>
                </a>
                <a href="#courses" className="button secondary">
                  See what you get
                </a>
              </div>
              <p className="note">
                See how students answer questions, use the timer and review answers.
              </p>
            </div>

            <div id="contact">
              <h2>Request a demo</h2>
              <div className="offer">
                <span className="price">
                  <del aria-label="Original price ₹999">₹999</del> <strong>₹399</strong>{" "}
                  <span>per student</span>
                </span>
                <p>
                  Full CUET series · No setup fee · <strong>Pay after setup</strong>
                </p>
              </div>
              <form
                ref={formRef}
                action="/api/contact"
                method="post"
                onInput={(event) => {
                  const target = event.target as HTMLInputElement;
                  target.setCustomValidity("");
                  setStatusMessage("");
                }}
                onSubmit={handleDemoSubmit}
              >
                <label>
                  Institute name
                  <input
                    name="coaching"
                    required
                    maxLength={200}
                    autoComplete="organization"
                    placeholder="Your coaching centre"
                  />
                </label>
                <label>
                  Your name
                  <input
                    name="name"
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Full name"
                  />
                </label>
                <label>
                  Email address
                  <input
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    placeholder="you@institute.in"
                  />
                </label>
                <label>
                  Mobile number
                  <input
                    name="phone"
                    type="tel"
                    required
                    maxLength={18}
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                  />
                </label>
                <button type="submit" className="button primary" disabled={submitting}>
                  Request Demo{" "}
                  <svg aria-hidden="true">
                    <use href="#arrow" />
                  </svg>
                </button>
                <p ref={statusRef} role="status">
                  {statusMessage}
                </p>
              </form>
            </div>
          </div>
        </section>

        <section id="institutions" aria-labelledby="trust-heading">
          <div className="wrap">
            <h2 id="trust-heading" className="eyebrow">
              Trusted by top institutions
            </h2>
            <div
              ref={logoRowRef}
              className={`logo-row${!reducedMotion ? "running" : ""}${logosPaused ? "paused" : ""}${logosOffscreen ? "offscreen" : ""}`}
            >
              <div
                className="logo-window"
                role="region"
                tabIndex={0}
                aria-label="Coaching institute logos"
              >
                <div className="logo-track">
                  <ul className="partners">
                    {PARTNERS.map((partner) => (
                      <li key={partner.src}>
                        <img
                          loading="lazy"
                          decoding="async"
                          className={partner.className}
                          src={logosLoaded ? partner.src : undefined}
                          alt=""
                        />
                        {partner.name}
                      </li>
                    ))}
                  </ul>
                  {!reducedMotion && (
                    <ul className="partners" aria-hidden="true">
                      {PARTNERS.map((partner) => (
                        <li key={`dup-${partner.src}`}>
                          <img
                            loading="lazy"
                            decoding="async"
                            className={partner.className}
                            src={logosLoaded ? partner.src : undefined}
                            alt=""
                          />
                          {partner.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
              <button
                id="pause"
                type="button"
                aria-label={logosPaused ? "Resume logos" : "Pause logos"}
                hidden={reducedMotion}
                onClick={() => setLogosPaused((prev) => !prev)}
              >
                <span aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        <section id="courses" className="block" aria-labelledby="courses-title">
          <div className="wrap">
            <div className="course-crest" aria-hidden="true">
              <svg
                viewBox="0 0 40 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <path d="M2 11 20 3l18 8-18 8Z" fill="#d8e8ff" />
                <path d="M9 15v8q11 8 22 0v-8M37 12v10" />
                <circle cx="37" cy="24" r="2" fill="currentColor" stroke="none" />
              </svg>
            </div>
            <h2 id="courses-title">
              <span>What your</span>{" "}
              <em>
                coaching centre
                <svg viewBox="0 0 320 16" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 14Q137 -8 316 9Q322 12 315 13Q159 3 3 16Z" fill="currentColor" />
                </svg>
              </em>{" "}
              gets
            </h2>
            <p className="branded">
              Students take tests and join classes on your own platform, with{" "}
              <strong>your name and logo.</strong>
            </p>
            <ul className="steps">
              <li>
                <div>
                  <h3>100 full-length mock tests</h3>
                  <p>Get 20 timed CUET mock tests per subject (English, 3 Domains &amp; GAT).</p>
                  <a className="offer-action" href="/cuet-mock-test.html" data-test-link>
                    See exam screen{" "}
                    <svg aria-hidden="true">
                      <use href="#arrow" />
                    </svg>
                  </a>
                </div>
                <svg className="art" aria-hidden="true" viewBox="0 0 156 140">
                  <circle cx="78" cy="71" r="63" fill="#e5eeff" />
                  <g transform="rotate(-10 68 68)">
                    <rect x="24" y="16" width="85" height="110" rx="10" fill="#1759ed" />
                    <rect x="31" y="23" width="71" height="96" rx="5" fill="white" />
                    <rect x="47" y="12" width="40" height="16" rx="5" fill="#141f66" />
                    <g strokeWidth="5" strokeLinecap="round" stroke="#b4caff">
                      <path d="M59 47h30M59 68h24M59 89h30M42 107h26" />
                    </g>
                    <path
                      d="m40 46 4 4 8-9m-12 26 4 4 8-9m-12 26 4 4 8-9"
                      stroke="#0ba886"
                      fill="none"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <circle cx="112" cy="97" r="34" fill="white" stroke="#12225f" strokeWidth="6" />
                  <path d="M112 70a27 27 0 0 1 23 41l-23-14Z" fill="#ffcf70" />
                  <path
                    d="M112 77v20l13 8"
                    fill="none"
                    stroke="#12225f"
                    strokeLinecap="round"
                    strokeWidth="5"
                  />
                  <circle cx="112" cy="97" r="4" fill="#1759ed" />
                </svg>
              </li>

              <li>
                <div>
                  <h3>Topic-wise tests</h3>
                  <p>Test one topic after class and see where students need more practice.</p>
                </div>
                <svg className="art" aria-hidden="true" viewBox="0 0 156 140">
                  <circle cx="78" cy="71" r="63" fill="#daf7f1" />
                  <path d="M9 54q33-6 68 9 34-15 68-9v72q-36-5-68 7-32-12-68-7Z" fill="#103774" />
                  <path
                    d="M16 45q35-4 61 10 27-14 61-10v72q-30-4-61 10-31-14-61-10Z"
                    fill="white"
                    stroke="#6ca4db"
                    strokeWidth="3"
                  />
                  <path d="M77 56v70" stroke="#7db6e3" strokeWidth="3" />
                  <path
                    d="M30 65l31 4m-31 10 31 4m-31 10 22 3m41-4 32-4m-32 17 21-3"
                    stroke="#aac8eb"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <circle cx="101" cy="45" r="33" fill="#087e77" />
                  <circle cx="101" cy="45" r="23" fill="none" stroke="white" strokeWidth="7" />
                  <circle cx="101" cy="45" r="10" fill="white" />
                  <path d="M101 45 136 10" stroke="#101e60" strokeWidth="5" strokeLinecap="round" />
                  <path d="M118 28V15l14-13v13h14l-14 13Z" fill="#ffad38" />
                </svg>
              </li>

              <li className="custom-offer">
                <div>
                  <h3>Unlimited custom mock tests</h3>
                  <p>Turn a photo of your notes or a paragraph into a test.</p>
                  <button
                    className="offer-action"
                    type="button"
                    data-open="demo"
                    aria-haspopup="dialog"
                    onClick={openDemoModal}
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="11" fill="currentColor" />
                      <path d="M10 7v10l7-5Z" fill="white" />
                    </svg>
                    Watch demo
                  </button>
                </div>
                <svg className="art" aria-hidden="true" viewBox="0 0 156 140">
                  <circle cx="78" cy="71" r="63" fill="#ffffff" opacity=".11" />
                  <g transform="rotate(9 74 72)">
                    <rect x="25" y="21" width="98" height="104" rx="12" fill="#8eafff" />
                    <rect x="32" y="13" width="98" height="104" rx="12" fill="white" />
                    <rect x="43" y="25" width="76" height="47" rx="6" fill="#dceaff" />
                    <circle cx="101" cy="39" r="8" fill="#ffbf42" />
                    <path d="m44 66 23-26 22 24 11-12 18 16v4H44Z" fill="#4777f4" />
                    <path
                      d="M46 86h62M46 99h38"
                      stroke="#aac3ff"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </g>
                  <path
                    d="m85 122 38-42 10 9-38 42Z"
                    fill="#ffe2a0"
                    stroke="#172b85"
                    strokeWidth="3"
                  />
                  <path d="m95 111 10 9" stroke="#172b85" strokeWidth="4" />
                  <path
                    d="M128 40q1 23 22 23-21 1-22 22-2-21-22-22 20-1 22-23M143 89q1 11 11 11-10 1-11 11-1-10-11-11 10-1 11-11"
                    fill="#ffca58"
                  />
                </svg>
              </li>

              <li>
                <div>
                  <h3>Live classes</h3>
                  <p>
                    Need a subject teacher? Our in-house teachers can run live classes on your
                    coaching centre’s website.
                  </p>
                </div>
                <svg className="art" aria-hidden="true" viewBox="0 0 156 140">
                  <circle cx="78" cy="71" r="63" fill="#f0eaff" />
                  <rect x="10" y="29" width="136" height="86" rx="9" fill="#152256" />
                  <rect x="17" y="36" width="122" height="72" rx="4" fill="#d9defe" />
                  <path d="M2 115h152q-2 10-13 10H15Q4 125 2 115" fill="#7989c5" />
                  <path d="M64 115h28" stroke="#dfe6ff" strokeWidth="5" strokeLinecap="round" />
                  <rect x="89" y="20" width="55" height="24" rx="6" fill="#e23853" />
                  <circle cx="100" cy="32" r="3.5" fill="white" />
                  <text x="108" y="36" fill="white" fontSize="12" fontWeight="bold">
                    LIVE
                  </text>
                  <path
                    d="M90 62h34M90 73h26M90 84h31"
                    stroke="#7488d7"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path d="M34 81V65q0-20 19-20 20 0 20 21v18Z" fill="#202453" />
                  <path d="M26 108q0-26 27-26 27 0 27 26" fill="#285ce5" />
                  <path d="M47 75v10q6 11 12 0V75" fill="#e29973" />
                  <path d="M39 63q11-1 16-11 3 8 12 11 1 18-14 18-14 0-14-18" fill="#ffbd8f" />
                  <path
                    d="M47 66v1m12-1v1m-9 6q3 3 6 0"
                    fill="none"
                    stroke="#402836"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </li>
            </ul>
          </div>
        </section>

        <section id="pricing" className="wrap block">
          <div id="get-started" className="pricing-panel">
            <div>
              <h2>
                One price for the <em>full CUET series</em>
              </h2>
              <span className="price">
                <del aria-label="Original price ₹999">₹999</del> <strong>₹399</strong>{" "}
                <span>per student</span>
              </span>
              <p>No setup fee. Pay after setup.</p>
            </div>
            <div className="signup">
              <svg
                className="platform-mark"
                viewBox="0 0 64 52"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <rect x="3" y="6" width="52" height="41" rx="7" fill="#699fff" fillOpacity=".14" />
                <path d="M4 16h42M10 11h.5m4 0h.5m4 0h.5" />
                <path d="m14 28 15-7 15 7-15 7zM20 32v5q9 6 18 0v-5m5-3v7" stroke="white" />
                <path
                  d="M53 1q1 9 10 10-9 1-10 10-1-9-10-10 9-1 10-10"
                  fill="#a9dfff"
                  stroke="none"
                />
              </svg>
              <p>
                Your coaching platform. <strong>Your name and logo.</strong>
              </p>
              <a className="button primary" href="#contact">
                Request Demo{" "}
                <svg aria-hidden="true">
                  <use href="#arrow" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        <section id="teachers" className="wrap block">
          <h2>
            What <em>teachers</em> say
          </h2>
          <div className="videos">
            {TEACHER_VIDEOS.map((t) => (
              <article key={t.id} className="story">
                <button
                  type="button"
                  data-video={t.id}
                  aria-label={t.label}
                  onClick={() => openTestimonialModal(t.id, t.label, t.poster)}
                >
                  <img loading="lazy" decoding="async" src={t.poster} alt="" />
                  <span className="time">{t.time}</span>
                  <span className="play" aria-hidden="true" />
                </button>
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="students" className="block">
          <div className="wrap">
            <h2>
              What <em>students</em> say
            </h2>
            <div className="review-layout">
              <div className="student-grid">
                {STUDENT_VIDEOS.map((s) => (
                  <article key={s.id} className="student">
                    <button
                      type="button"
                      data-video={s.id}
                      aria-label={s.label}
                      onClick={() => openTestimonialModal(s.id, s.label, s.poster)}
                    >
                      <img loading="lazy" decoding="async" src={s.poster} alt="" />
                      <span className="time">{s.time}</span>
                      <span className="play" aria-hidden="true" />
                    </button>
                    <div>
                      <h3>{s.name}</h3>
                      <p>{s.meta}</p>
                    </div>
                  </article>
                ))}
              </div>
              <div
                ref={reviewsRef}
                id="reviews"
                tabIndex={0}
                role="region"
                aria-label="Written student reviews"
              >
                {WRITTEN_REVIEWS.map((review) => (
                  <article key={review.author} className="feedback">
                    <h3 lang={review.hinglish ? "hi-Latn" : undefined}>{review.title}</h3>
                    <blockquote lang={review.hinglish ? "hi-Latn" : undefined}>
                      {review.quote}
                    </blockquote>
                    <p>
                      <span aria-hidden="true">{review.initials}</span>
                      {review.author}
                      {review.hinglish && <small>Hinglish translation</small>}
                    </p>
                  </article>
                ))}
              </div>
            </div>
            <div className="review-nav" hidden={!reviewNavReady}>
              <button
                type="button"
                aria-label="Previous reviews"
                aria-controls="reviews"
                disabled={prevDisabled}
                onClick={() => scrollReviews(-1)}
              >
                <svg aria-hidden="true">
                  <use href="#arrow" />
                </svg>
              </button>
              <span role="status">{reviewCaption}</span>
              <button
                type="button"
                aria-label="Next reviews"
                aria-controls="reviews"
                disabled={nextDisabled}
                onClick={() => scrollReviews(1)}
              >
                <svg aria-hidden="true">
                  <use href="#arrow" />
                </svg>
              </button>
            </div>
          </div>
        </section>

        <section id="faq" className="wrap block">
          <h2>
            Questions from <em>institutes</em>
          </h2>
          <div className="faq-list">
            <details>
              <summary>What is included in the CUET test series?</summary>
              <p>
                You get 100 full-length mock tests (20 per subject including English, 3 Domains
                &amp; GAT), topic-wise tests and as many custom tests as you need. Students take
                tests and join live classes on a platform with your coaching centre’s name and logo.
                You can check each student’s score and time per question.
              </p>
            </details>
            <details>
              <summary>How do I make a test from my own notes?</summary>
              <p>
                Select “Watch demo” under Unlimited custom mock tests to see how a teacher turns a
                paragraph into a practice question.
              </p>
            </details>
            <details>
              <summary>What if we don’t have a teacher for a subject?</summary>
              <p>
                PrepareKaro’s in-house teachers will teach that subject live on your coaching
                centre’s website. Students join the class on a platform that carries your name and
                logo.
              </p>
            </details>
            <details>
              <summary>How much does it cost and when do I pay?</summary>
              <p>
                The full CUET series costs ₹399 per student. Pay after setup. There is no setup fee.
              </p>
            </details>
            <details>
              <summary>Can I see the student interface before I sign up?</summary>
              <p>
                Yes. <a href="/cuet-mock-test.html">Choose a stream</a> to preview the student
                interface with sample questions. This is not a full mock test.
              </p>
            </details>
            <details>
              <summary>How do I get started?</summary>
              <p>
                Enter your coaching centre’s name and your contact details in the form. Select
                “Request Demo” so our team can contact you to arrange a demo.
              </p>
            </details>
          </div>
          <div className="actions">
            <a className="button primary" href="#contact">
              Request Demo{" "}
              <svg aria-hidden="true">
                <use href="#arrow" />
              </svg>
            </a>
            <a href="/cuet-mock-test.html" data-test-link className="button secondary">
              See the CUET exam-center screen
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <section id="support" tabIndex={-1} aria-labelledby="support-title">
            <h2 id="support-title">Contact support</h2>
            <a href="tel:+919625394589">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 3H5a2 2 0 0 0-2 2c.6 8.4 7.6 15.4 16 16a2 2 0 0 0 2-2v-2.4c0-.8-.5-1.5-1.3-1.8l-3.5-1.2-2.5 2.3a16 16 0 0 1-5.6-5.6l2.3-2.5-1.2-3.5A2 2 0 0 0 7 3Z" />
              </svg>
              +91 9625394589
            </a>
            <a href="mailto:kushagra@preparekaro.in">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="3" />
                <path d="m3 6 9 7 9-7" />
              </svg>
              kushagra@preparekaro.in
            </a>
          </section>
          <a className="brand" href="#home">
            <img src="/assets/brand-sm.webp" width={480} height={140} alt="PrepareKaro" />
          </a>
          <nav aria-label="Footer">
            <a href="#courses">What you get</a>
            <a href="#pricing">Pricing</a>
            <a href="/cuet-mock-test.html" data-test-link>
              Student exam screen
            </a>
            <a href="#support">Support</a>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </nav>
          <p>© 2026 PrepareKaro</p>
        </div>
      </footer>

      <dialog
        ref={demoDialogRef}
        id="demo"
        aria-labelledby="demo-heading"
        onClick={(event) => {
          if (event.target === event.currentTarget || (event.target as HTMLElement).closest("a")) {
            demoDialogRef.current?.close();
          }
        }}
        onClose={() => demoVideoRef.current?.pause()}
      >
        <button
          type="button"
          className="close"
          aria-label="Close demonstration"
          onClick={() => demoDialogRef.current?.close()}
        >
          ×
        </button>
        <h2 id="demo-heading">From notes to a mock test</h2>
        <video
          ref={demoVideoRef}
          muted
          playsInline
          preload="none"
          aria-label="A teacher scans a biology passage and creates three questions. A student selects an answer and presses Save and Next in the timed CBT."
          onPlay={() => setDemoBtnLabel("Pause")}
          onPause={() => setDemoBtnLabel("Play")}
          onEnded={() => setDemoBtnLabel("Replay")}
        />
        <div>
          <button type="button" className="button" id="play-demo" onClick={toggleDemoPlayback}>
            {demoBtnLabel}
          </button>
        </div>
      </dialog>

      <dialog
        ref={playerDialogRef}
        id="player"
        aria-label={playerLabel}
        onClick={(event) => {
          if (event.target === event.currentTarget || (event.target as HTMLElement).closest("a")) {
            playerDialogRef.current?.close();
          }
        }}
        onClose={resetPlayerModal}
      >
        <button
          type="button"
          className="close"
          aria-label="Close video"
          onClick={() => playerDialogRef.current?.close()}
        >
          ×
        </button>
        <video ref={playerVideoRef} playsInline controls preload="none" />
      </dialog>
    </div>
  );
}
