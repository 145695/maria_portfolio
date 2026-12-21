import { useEffect, useState } from "react";

export function useInView(ref, { threshold = 0.5, rootMargin = "0px" } = {}) {
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === "undefined") return;
        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold, rootMargin }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [ref, threshold, rootMargin]);

    return inView;
}