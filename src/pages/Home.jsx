import { useEffect, useState } from "react";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { ProjectsPaper } from "../components/ProjectsSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";

/* navbar targets that live inside the notebook → spread index */
const BOOK_PAGES = {
  "#hero": 1,     // first page: maria's portfolio
  "#about": 2,    // spread: card + about me
  "#skills": 3,   // spread: my skills + my projects
  "#projects": 3, // same spread (my projects is on the right)
  "#teaching": 4, // spread: teaching cs + get in touch
};

export const Home = () => {
  const [spread, setSpread] = useState(1);

  /* follow OS theme */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      document.documentElement.classList.toggle("dark", mq.matches);
    };
    applyTheme();
    mq.addEventListener("change", applyTheme);
    return () => mq.removeEventListener("change", applyTheme);
  }, []);

  const handleNavigate = (href) => {
    if (href in BOOK_PAGES) {
      /* flip the notebook to that page and bring the book into view */
      setSpread(BOOK_PAGES[href]);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    /* #contacts stays as it is → scroll to the section below */
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <Navbar onNavigate={handleNavigate} />

        <main className="relative z-10">
          {/* the notebook — spreads 1..5 */}
          <HeroSection spread={spread} onSpreadChange={setSpread} />

          {/* scroll 1: falling projects paper (details) */}
          <ProjectsPaper />

          {/* scroll 2: contact letter */}
          <section
              id="contacts"
              className="relative z-10 flex min-h-screen snap-start flex-col items-center justify-center px-4 py-20"
          >
            <div className="paper-card paper-lines relative w-[94vw] max-w-[900px] px-6 py-8 sm:px-10 sm:py-10">
              <span className="absolute -top-2.5 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-2deg] bg-white/60 shadow-sm backdrop-blur-[1px]" />

              <div className="mb-2 flex items-baseline justify-between">
              <span className="font-script text-2xl leading-none text-ink-soft sm:text-3xl">
                get in touch
              </span>
                <span className="text-xs tabular-nums text-ink-soft/60">
                one last note
              </span>
              </div>

              <ContactSection />
            </div>
          </section>

          {/* scroll 3: credits + back to top */}
          <Footer />
        </main>
      </div>
  );
};