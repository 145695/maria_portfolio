import { useEffect, useRef } from "react";
import "./StickOn.css";

export const StickOn = ({ children, className = "" }) => {
    const ref = useRef(null);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let frame = 0;
        const update = () => {
            frame = 0;
            const el = ref.current;
            if (!el) return;
            const vh = window.innerHeight;
            // 0 when it enters from the bottom, 1 when its top reaches mid-screen
            const p = (vh - el.getBoundingClientRect().top) / (vh * 0.5);
            el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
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

    return (
        <div ref={ref} className={`stick-on ${className}`}>
            {children}
        </div>
    );
};