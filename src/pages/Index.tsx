import { useEffect } from "react";
import SEO from "@shared/components/SEO";
import { Navbar } from "@shared/components/landing/Navbar";
import { Hero } from "@shared/components/landing/Hero";
import { TrustMarquee } from "@shared/components/landing/TrustMarquee";
import { WhyChooseUs } from "@shared/components/landing/WhyChooseUs";
import { TeacherTestimonials } from "@shared/components/landing/TeacherTestimonials";
import { StudentTestimonials } from "@shared/components/landing/StudentTestimonials";
import { GrowthPlan } from "@shared/components/landing/GrowthPlan";
import { Footer } from "@shared/components/landing/Footer";
import { ScrollChrome } from "@shared/components/landing/ui/ScrollChrome";
import { TechBackground } from "@shared/components/landing/TechBackground";
import "@shared/components/landing/univ-landing.css";

const PAGE_TITLE = "PrepareKaro — CUET Test Series & Platform for Coaching Centers";
const PAGE_DESCRIPTION =
  "PrepareKaro is a CUET test series and platform for coaching centers: exam-like mocks, all-India ranks, analytics, and faculty support. Start now and pay after 15 days.";

export default function Index() {
  useEffect(() => {
    const prevTitle = document.title;
    const prevScrollPaddingTop = document.documentElement.style.scrollPaddingTop;
    document.title = PAGE_TITLE;
    document.documentElement.style.scrollPaddingTop = "5.5rem";

    return () => {
      document.title = prevTitle;
      document.documentElement.style.scrollPaddingTop = prevScrollPaddingTop;
    };
  }, []);

  return (
    <div className="univ-landing relative min-h-screen">
      <SEO title={PAGE_TITLE} description={PAGE_DESCRIPTION} canonical="https://preparekaro.in/" />
      <TechBackground />
      <div className="relative z-10">
        <ScrollChrome />
        <Navbar />
        <main>
          <Hero />
          <TrustMarquee />
          <WhyChooseUs />
          <TeacherTestimonials />
          <StudentTestimonials />
          <GrowthPlan />
        </main>
        <Footer />
      </div>
    </div>
  );
}
