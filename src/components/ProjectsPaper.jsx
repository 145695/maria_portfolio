import { useEffect, useRef, useState } from "react";
import { useInView } from "@/lib/hooks";
import projects from "../data/projects.json";
import "./ProjectsPaper.css";

export const ProjectsPaper = () => {
    const sectionRef = useRef(null);
    const inView = useInView(sectionRef, { threshold: 0.35 });
    const count = projects.length;

    const stackRef = useRef(null);
    const [index, setIndex] = useState(0);
    const [dx, setDx] = useState(0);
    const [dragging, setDragging] = useState(false);
    const [leaving, setLeaving] = useState(0); // -1 left, 1 right
    const start = useRef(null);
    const timer = useRef(null);

    // the fall follows the scroll position, so it also reverses when you scroll up
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let frame = 0;
        const update = () => {
            frame = 0;
            const section = sectionRef.current;
            const stack = stackRef.current;
            if (!section || !stack) return;
            const vh = window.innerHeight;
            const progress = Math.min(1, Math.max(0, 1 - section.getBoundingClientRect().top / vh));
            const left = 1 - progress;
            stack.style.transform = `translateY(${-left * 35}vh) rotate(${-left * 6}deg)`;
            stack.style.opacity = Math.min(1, progress * 1.6);
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    useEffect(() => () => clearTimeout(timer.current), []);

    // throw the top sheet away, then move it to the back of the stack
    const next = (dir = -1) => {
        if (count < 2 || leaving) return;
        setLeaving(dir);
        timer.current = setTimeout(() => {
            setIndex((i) => (i + 1) % count);
            setLeaving(0);
        }, 280);
    };
    const back = () => {
        if (count < 2 || leaving) return;
        setIndex((i) => (i - 1 + count) % count);
    };

    useEffect(() => {
        const onKey = (e) => {
            if (!inView || e.target?.closest?.("input, textarea, select")) return;
            if (e.key === "ArrowRight") next();
            if (e.key === "ArrowLeft") back();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    });

    const onPointerDown = (e) => {
        if (leaving || count < 2 || e.target.closest("a, button")) return;
        start.current = e.clientX;
        setDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e) => {
        if (start.current !== null) setDx(e.clientX - start.current);
    };
    const endDrag = (e) => {
        if (start.current === null) return;
        const moved = e.clientX - start.current;
        start.current = null;
        setDragging(false);
        setDx(0);
        if (e.type === "pointerup" && Math.abs(moved) > 80) (moved < 0 ? next() : back());
    };

    const styleFor = (depth) => {
        if (depth === 0) {
            const x = leaving ? `${leaving * 120}%` : `${dx}px`;
            const turn = leaving ? leaving * 18 : dx / 25;
            return { transform: `translateX(${x}) rotate(${turn}deg)`, zIndex: count };
        }
        const tilt = depth % 2 ? 2.5 : -2.5;
        return {
            transform: `translateY(${Math.min(depth, 2) * 14}px) rotate(${tilt}deg)`,
            zIndex: count - depth,
            opacity: depth > 2 ? 0 : 1,
            visibility: depth > 2 ? "hidden" : "visible",
        };
    };

    return (
        <section
            id="projects"
            ref={sectionRef}
            className="relative z-10 flex min-h-screen snap-start flex-col items-center justify-center overflow-x-clip px-4 py-20"
        >
            {count === 0 ? (
                <p className="font-display text-2xl">Projects coming soon.</p>
            ) : (
                <>
                    <div ref={stackRef} className="ps-stack">
                        {projects.map((project, i) => {
                            const depth = (i - index + count) % count;
                            const top = depth === 0;
                            return (
                                <article
                                    key={project.title}
                                    className={`ps-sheet${top ? " ps-top" : ""}${top && dragging ? " ps-drag" : ""}`}
                                    style={styleFor(depth)}
                                    aria-hidden={!top}
                                    onPointerDown={top ? onPointerDown : undefined}
                                    onPointerMove={top ? onPointerMove : undefined}
                                    onPointerUp={top ? endDrag : undefined}
                                    onPointerCancel={top ? endDrag : undefined}
                                >
                                    <h2 className="ps-title">{project.title}</h2>
                                    <p className="ps-text">{project.description}</p>
                                    <div className="ps-links">
                                        {project.repoUrl && (
                                            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" tabIndex={top ? 0 : -1}>
                                                github
                                            </a>
                                        )}
                                        {project.downloadUrl && (
                                            <a href={project.downloadUrl} tabIndex={top ? 0 : -1}>
                                                download
                                            </a>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>

                    <div className="ps-dots" aria-hidden="true">
                        {projects.map((p, i) => (
                            <span key={p.title} className={i === index ? "ps-dot ps-dot-on" : "ps-dot"} />
                        ))}
                    </div>
                    <p className="ps-count" aria-live="polite">{index + 1} of {count}</p>
                </>
            )}
        </section>
    );
};