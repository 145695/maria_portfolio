import { ArrowUp } from "lucide-react";
import { StickOn } from "./StickOn"; // adjust the path if Footer is in another folder

export const Footer = () => {
  return (
      <section
          id="credits"
          className="relative z-10 flex min-h-screen snap-start flex-col items-center justify-center px-4 py-20"
      >
        <StickOn>
          <div className="paper-card paper-lines relative w-[94vw] max-w-[560px] px-8 py-10 text-center">
            {/* tape */}
            <span className="stick-tape absolute -top-2.5 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-2deg] bg-white/60 shadow-sm backdrop-blur-[1px]" />

            <p className="font-script text-3xl text-ink-soft">the end</p>

            <h3 className="mt-1 font-display text-2xl text-ink">
              Thanks for flipping through
            </h3>

            <p className="mt-3 text-ink-soft">
              &copy; {new Date().getFullYear()} Maria Boukhelfa. All rights reserved.
            </p>

            <div className="mt-6 flex justify-center">
              <a href="#hero" className="cosmic-button inline-flex items-center gap-2">
                <ArrowUp className="h-4 w-4" />
                Back to top
              </a>
            </div>
          </div>
        </StickOn>
      </section>
  );
};