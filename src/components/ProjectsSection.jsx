import { cn } from "@/lib/utils";
import projects from "../data/projects.json";
import courses from "../data/courses.json";

// the swipeable paper stack now lives in its own file
export { ProjectsPaper } from "./ProjectsPaper";

const INSTAGRAM_ICON =
    "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/instagram.svg";

const BrandMask = ({ url, className = "h-4 w-4" }) => (
    <span
        aria-hidden="true"
        className={cn("inline-block shrink-0 bg-current", className)}
        style={{
            WebkitMaskImage: `url(${url})`,
            maskImage: `url(${url})`,
            WebkitMaskSize: "contain",
            maskSize: "contain",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
        }}
    />
);

/* -------- book page: ONLY project titles in scrollable bubbles -------- */
export const ProjectsBookPage = () => (
    <div className="nb-projects-book nb-scroll">
        {projects.map((project) => (
            <span key={project.title} className="nb-bubble nb-bubble-project" title={project.title}>
                {project.title}
            </span>
        ))}

        {projects.length === 0 && (
            <span className="nb-bubble nb-bubble-project" style={{ gridColumn: "1 / -1" }}>
                Projects coming soon.
            </span>
        )}
    </div>
);

/* -------- book page: Teaching -------- */
export const TeachingSection = () => (
    <div className="nb-teaching">
        <p>
            I share computer science and software engineering tutorials on Instagram — a
            full course is on the way, follow along there.
        </p>

        <a
            href="https://instagram.com/maria_learn_cs"
            target="_blank"
            rel="noopener noreferrer"
            className="nb-ig-pill"
        >
            <BrandMask url={INSTAGRAM_ICON} className="h-[1.1em] w-[1.1em]" />
            @maria_learn_cs
        </a>

        {courses.length > 0 && (
            <div className="nb-courses">
                {courses.map((course) => (
                    <span key={course.title} className="nb-bubble">
                        {course.title}
                    </span>
                ))}
            </div>
        )}
    </div>
);