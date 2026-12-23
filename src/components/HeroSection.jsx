import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PageFlip } from "page-flip";
import { useInView } from "@/lib/hooks";
import { AboutSection } from "./AboutSection";
import { SkillsSection } from "./SkillsSection";
import { ProjectsBookPage, TeachingSection } from "./ProjectsSection";
import "./HeroSection.css";

const PAGE_COUNT = 8;

const CONTACT_LINKS = [
    { label: "github.com/145695", href: "https://github.com/145695" },
    { label: "LinkedIn", href: "https://linkedin.com/in/maria-boukhelfa-5b0b8333a" },
];

const scrollToId = (id) =>
    (document.getElementById(id) || document.getElementById(`${id}s`))?.scrollIntoView({
        behavior: "smooth",
    });

const spreadFromPage = (page) => {
    if (page <= 0) return 1;
    if (page <= 2) return 2;
    if (page <= 4) return 3;
    if (page <= 6) return 4;
    return 5;
};

const pageFromSpread = (s) => {
    if (s <= 1) return 0;
    return (s - 2) * 2 + 1;
};

const Avatar = () => {
    const [ok, setOk] = useState(true);
    return (
        <span className="nb-avatar">
      {ok ? (
          <img
              src="/maria.png"
              alt="Maria Boukhelfa"
              onError={() => setOk(false)}
          />
      ) : (
          "M"
      )}
    </span>
    );
};

/* ---- SVG sticker icons (no emojis) ---- */
const StarIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.6l2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.1l-5.7 3.1 1.2-6.4L2.8 9.3l6.4-.8L12 2.6z" />
    </svg>
);

const HeartIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 20.5s-7.5-4.6-9.2-9.4C1.5 7.6 4 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.2 0 5.7 3.1 4.4 6.6-1.7 4.8-9.2 9.4-9.2 9.4z" />
    </svg>
);

const FlowerIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="6.6" r="2.8" />
        <circle cx="17" cy="10.4" r="2.8" />
        <circle cx="15.1" cy="16.2" r="2.8" />
        <circle cx="8.9" cy="16.2" r="2.8" />
        <circle cx="7" cy="10.4" r="2.8" />
        <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
    </svg>
);

const CoffeeIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 8.5h11v6.5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8.5z" />
        <path d="M15 9.5h2.1a2.75 2.75 0 0 1 0 5.5H15" />
        <path d="M7.4 5.2c.5-.5.5-1.2 0-1.7M10.6 5.2c.5-.5.5-1.2 0-1.7" />
    </svg>
);

const Titled = ({ title, children }) => (
    <>
        <h2>{title}</h2>
        <div className="nb-body">{children}</div>
    </>
);

const buildPages = (firstPage) => [
    /* p0 — alone: centered maria's portfolio with stars around */
    <div className="nb-firstpage">
        <div className="nb-firstpage-center">
            <span className="nb-fp-star s1" aria-hidden="true">★</span>
            <span className="nb-fp-star s2" aria-hidden="true">★</span>
            <span className="nb-fp-star s3" aria-hidden="true">★</span>
            <span className="nb-fp-star s4" aria-hidden="true">★</span>
            <span className="nb-fp-star s5" aria-hidden="true">★</span>
            <span className="nb-fp-star s6" aria-hidden="true">★</span>
            <h1>maria's</h1>
            <span className="nb-firstpage-sub">portfolio</span>
        </div>
    </div>,

    /* p1 — postcard card */
    <>
        <div className="nb-postcard">
            <b>
                full stack
                <br />
                dev
            </b>
            <div>
                <Avatar />
                <span>loves coding</span>
            </div>
        </div>

        <div
            style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "center",
                gap: "1.1cqw",
                marginTop: "4.5cqh",
            }}
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
        >
            <button
                type="button"
                className="nb-pill"
                style={{
                    fontSize: "clamp(12px, 3.1cqw, 16px)",
                    padding: "0.7em 1.35em",
                }}
                onClick={() => scrollToId("contact")}
            >
                get in touch ›
            </button>

            <a
                href="/Maria-Boukhelfa-CV.pdf"
                download="Maria-Boukhelfa-CV.pdf"
                className="nb-pill"
                style={{
                    fontSize: "clamp(12px, 3.1cqw, 16px)",
                    padding: "0.7em 1.35em",
                }}
            >
                download cv ↓
            </a>
        </div>
    </>,

    /* p2 — about me */
    <Titled title="About me">
        <AboutSection />
    </Titled>,

    /* p3 — my skills */
    <Titled title="my skills">
        <SkillsSection />
    </Titled>,

    /* p4 — my projects */
    <>
        <h2>my projects</h2>
        <ProjectsBookPage />
        <button
            type="button"
            className="nb-pill nb-below"
            onClick={() => scrollToId("projects")}
        >
            see projects ↓
        </button>
    </>,

    /* p5 — teaching cs */
    <Titled title="teaching cs">
        <TeachingSection />
    </Titled>,

    /* p6 — get in touch */
    <>
        <h2>get in touch</h2>
        <div className="nb-get-touch">
            <p>Have a project or an idea? Write to me.</p>
            <button
                type="button"
                className="nb-big-pill"
                onClick={() => scrollToId("contact")}
            >
                write to me ›
            </button>
        </div>
    </>,

    /* p7 — contacts */
    <>
        <h2>contacts</h2>
        <div className="nb-list">
            {CONTACT_LINKS.map((l) => (
                <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {l.label}
                </a>
            ))}
        </div>
        <div
            className="nb-push"
            style={{ display: "flex", flexDirection: "column", gap: "0.6em" }}
        >
        </div>
    </>,
];

export const HeroSection = ({ spread, onSpreadChange }) => {
    const sectionRef = useRef(null);
    const holderRef = useRef(null);
    const flipRef = useRef(null);
    const changeRef = useRef(onSpreadChange);
    changeRef.current = onSpreadChange;
    const prevPropRef = useRef(spread);

    const [pageEls, setPageEls] = useState([]);
    const [open, setOpen] = useState(false);
    const [settled, setSettled] = useState(false);
    const [closedBack, setClosedBack] = useState(false);
    const [flippingOver, setFlippingOver] = useState(false);
    const [resetting, setResetting] = useState(false);
    const [activeSpread, setActiveSpread] = useState(1);
    const [assetsReady, setAssetsReady] = useState(false);

    const spreadRef = useRef(0);
    const autoOpenedRef = useRef(false);
    const lastCloseRef = useRef(0);
    const timersRef = useRef([]);

    const openRef = useRef(false);
    const settledRef = useRef(false);
    const closeBookRef = useRef(null);
    const closeBackRef = useRef(null);

    const inView = useInView(sectionRef, { threshold: 0.4 });
    const pages = buildPages(() => flipRef.current?.turnToPage(0));

    const clearTimers = () => {
        timersRef.current.forEach(clearTimeout);
        timersRef.current = [];
    };

    const applySpread = useCallback((s) => {
        spreadRef.current = s;
        setActiveSpread(s);
        changeRef.current?.(s);
    }, []);

    useEffect(() => {
        const img = new Image();
        const finish = () => setAssetsReady(true);
        img.onload = finish;
        img.onerror = finish;
        img.src = "/maria.jpg";
        const fallback = setTimeout(() => setAssetsReady(true), 1200);
        return () => {
            clearTimeout(fallback);
            img.onload = null;
            img.onerror = null;
        };
    }, []);

    useEffect(() => () => clearTimers(), []);

    const flipToSpread = useCallback((s) => {
        const pf = flipRef.current;
        if (!pf) return;
        const page = pageFromSpread(s);
        if ((pf.getCurrentPageIndex?.() ?? 0) !== page) {
            pf.flip(page, "bottom");
        }
    }, []);

    const openBook = useCallback(
        (target = 1) => {
            if (Date.now() - lastCloseRef.current < 500) return;
            if (flippingOver || closedBack) return;
            const s = Math.max(1, target);

            if (open) {
                if (s !== spreadRef.current) {
                    applySpread(s);
                    flipToSpread(s);
                }
                return;
            }

            setOpen(true);
            setSettled(false);
            applySpread(s);

            clearTimers();
            timersRef.current.push(
                setTimeout(() => {
                    setSettled(true);
                    if (s > 1) flipToSpread(s);
                }, 1050)
            );
        },
        [open, flipToSpread, applySpread, flippingOver, closedBack]
    );

    const closeBook = useCallback(() => {
        if (!open) return;
        if (spreadRef.current !== 1) return;
        lastCloseRef.current = Date.now();

        clearTimers();
        setClosedBack(false);
        setSettled(false);
        setOpen(false);
        applySpread(0);
    }, [open, applySpread]);

    const closeFromBack = useCallback(() => {
        if (!open || !settled || closedBack || flippingOver) return;
        if (spreadRef.current !== 5) return;

        clearTimers();
        lastCloseRef.current = Date.now();
        setClosedBack(true);

        timersRef.current.push(
            setTimeout(() => {
                setFlippingOver(true);

                // swap to the front cover while the book is edge-on
                timersRef.current.push(
                    setTimeout(() => {
                        setResetting(true);
                        setClosedBack(false);
                        setOpen(false);
                        setSettled(false);
                        applySpread(0);
                        flipRef.current?.turnToPage(0);
                    }, 350)
                );

                // restore transitions only after the flip has finished
                timersRef.current.push(
                    setTimeout(() => {
                        setFlippingOver(false);
                        setResetting(false);
                    }, 720)
                );
            }, 950)
        );
    }, [open, settled, closedBack, flippingOver, applySpread]);

    openRef.current = open;
    settledRef.current = settled;
    closeBookRef.current = closeBook;
    closeBackRef.current = closeFromBack;

    useEffect(() => {
        if (!assetsReady || autoOpenedRef.current) return;
        autoOpenedRef.current = true;

        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const initial = typeof spread === "number" && spread > 1 ? spread : 1;
        const t = setTimeout(() => openBook(initial), reduced ? 50 : 750);
        return () => clearTimeout(t);
    }, [assetsReady, spread, openBook]);

    useEffect(() => {
        if (spread === undefined) return;
        if (prevPropRef.current === spread) return;
        prevPropRef.current = spread;

        if (flippingOver || closedBack) return;

        if (spread === 0) {
            if (!open) return;
            if (spreadRef.current === 1) {
                closeBook();
            } else if (spreadRef.current === 5) {
                closeFromBack();
            } else {
                flipToSpread(1);
                timersRef.current.push(
                    setTimeout(() => closeBookRef.current?.(), 1150)
                );
            }
            return;
        }

        if (!open) {
            openBook(spread);
            return;
        }
        if (spread !== spreadRef.current) {
            applySpread(spread);
            flipToSpread(spread);
        }
    }, [
        spread,
        open,
        openBook,
        closeBook,
        closeFromBack,
        flipToSpread,
        applySpread,
        flippingOver,
        closedBack,
    ]);

    useEffect(() => {
        const holder = holderRef.current;
        if (!holder) return;

        const host = document.createElement("div");
        host.style.cssText = "position:absolute;inset:0;width:100%;height:100%;";
        holder.appendChild(host);

        const els = Array.from({ length: PAGE_COUNT }, (_, i) => {
            const el = document.createElement("div");
            el.className = `nb-page ${i % 2 === 0 ? "r" : "l"}`;

            const inner = document.createElement("div");
            inner.className = "nb-in";

            const keep = (e) => {
                if (e.target?.closest?.("a, button, input, textarea, select, label")) {
                    e.stopPropagation();
                }
            };
            inner.addEventListener("mousedown", keep);
            inner.addEventListener("touchstart", keep, { passive: true });
            inner.addEventListener("click", keep);

            el.appendChild(inner);
            host.appendChild(el);
            return el;
        });

        const pf = new PageFlip(host, {
            width: 328,
            height: 461,
            size: "stretch",
            minWidth: 120,
            maxWidth: 1000,
            minHeight: 170,
            maxHeight: 1400,
            usePortrait: false,
            showCover: true,
            flippingTime: 1050,
            maxShadowOpacity: 0.45,
            mobileScrollSupport: true,
            clickEventForward: true,
            startPage: 0,
        });

        pf.loadFromHTML(els);

        pf.on("flip", (e) => {
            const page =
                typeof e.data === "number"
                    ? e.data
                    : pf.getCurrentPageIndex?.() ?? 0;
            const s = spreadFromPage(page);
            if (s === spreadRef.current) return;
            setClosedBack(false);
            applySpread(s);
        });

        flipRef.current = pf;
        setPageEls(els.map((el) => el.firstChild));

        const isInteractive = (t) =>
            t?.closest?.("a,button,input,textarea,select,label");
        let drag = null;

        const onDown = (e) => {
            if (!openRef.current || !settledRef.current) return;
            if (spreadRef.current !== 1) return;
            if (isInteractive(e.target)) return;
            drag = { x: e.clientX, y: e.clientY };
        };

        const onUp = (e) => {
            const d = drag;
            drag = null;
            if (!d) return;
            if (!openRef.current || !settledRef.current) return;
            if (spreadRef.current !== 1) return;

            const dx = e.clientX - d.x;
            const dy = e.clientY - d.y;

            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) && dx > 0) {
                closeBookRef.current?.();
                return;
            }

            if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
                const rect = holder.getBoundingClientRect();
                if (e.clientX < rect.left + rect.width / 2) {
                    closeBookRef.current?.();
                }
            }
        };

        const onCancel = () => {
            drag = null;
        };

        holder.addEventListener("pointerdown", onDown);
        holder.addEventListener("pointerup", onUp);
        holder.addEventListener("pointercancel", onCancel);

        return () => {
            clearTimers();
            holder.removeEventListener("pointerdown", onDown);
            holder.removeEventListener("pointerup", onUp);
            holder.removeEventListener("pointercancel", onCancel);
            flipRef.current = null;
            setPageEls([]);
            pf.destroy();
        };
    }, [applySpread]);

    useEffect(() => {
        const onKey = (e) => {
            if (e.target?.closest?.("input, textarea, select")) return;
            if (!inView) return;

            if (!openRef.current) {
                if (flippingOver || closedBack) return;
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openBook(1);
                }
                return;
            }

            if (e.key === "ArrowRight") {
                flipRef.current?.flipNext("bottom");
            } else if (e.key === "ArrowLeft") {
                if (spreadRef.current === 1 && settledRef.current) {
                    closeBookRef.current?.();
                } else {
                    flipRef.current?.flipPrev("bottom");
                }
            } else if (e.key === "Escape") {
                if (spreadRef.current === 1) closeBookRef.current?.();
                else if (spreadRef.current === 5) closeBackRef.current?.();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [inView, openBook, flippingOver, closedBack]);

    const onCoverKey = (e) => {
        if (open) return;
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openBook(1);
        }
    };

    const canCloseFromBack =
        open && settled && !closedBack && !flippingOver && activeSpread === 5;

    return (
        <section id="hero" ref={sectionRef} className="nb-hero snap-start">
            <div className="nb-stage">
                <div className="nb-floaty">
                    <div
                        className={`nb-book${open ? " open" : ""}${
                            settled ? " settled" : ""
                        }${closedBack ? " closed-back" : ""}${
                            flippingOver ? " flipping-over" : ""
                        }${resetting ? " resetting" : ""}`}
                    >
                        <div className="nb-shadow" />

                        <div className="nb-outer">
                            <div className="nb-outer-back" aria-hidden="true" />

                            <div className="nb-inner" ref={holderRef} />

                            <div
                                className="nb-outer-cover"
                                role="button"
                                tabIndex={open ? -1 : 0}
                                aria-label="Open the notebook"
                                onClick={() => openBook(1)}
                                onKeyDown={onCoverKey}
                            >
                <span className="nb-cover-face front">
                  <span className="nb-cover-kicker" aria-hidden="true">
                    my little corner
                  </span>

                  <span className="nb-cover-title">
                    <b>notes &amp; code</b>
                    <small>by maria</small>
                  </span>

                  <span className="nb-sticker-badge" aria-hidden="true">
                    hi!
                  </span>
                  <span className="nb-sticker sticker-code" aria-hidden="true">
                    &lt;/&gt;
                  </span>
                  <span className="nb-sticker sticker-bug" aria-hidden="true">
                    bug-free*
                  </span>
                  <span className="nb-sticker sticker-coffee" aria-hidden="true">
                    <CoffeeIcon />
                  </span>
                  <span className="nb-sticker sticker-star" aria-hidden="true">
                    <StarIcon />
                  </span>
                  <span className="nb-sticker sticker-love" aria-hidden="true">
                    <HeartIcon />
                  </span>
                  <span className="nb-sticker sticker-flower" aria-hidden="true">
                    <FlowerIcon />
                  </span>
                  <span className="nb-sticker sticker-tag" aria-hidden="true">
                    full stack dev
                  </span>
                </span>

                                {/* inside left brown cover: stitched pouch + SD card poking out */}
                                <span className="nb-cover-face back">
                  <span className="nb-pouch" aria-hidden="true">
                    <span className="nb-sd">
                      <span className="nb-sd-pins" />
                      <span className="nb-sd-notch" />
                      <span className="nb-sd-label">64GB</span>
                    </span>
                    <span className="nb-pouch-body">
                      <span className="nb-pouch-stitch" />
                    </span>
                    <span className="nb-pouch-slot" />
                  </span>
                </span>
                            </div>
                        </div>

                        {canCloseFromBack && (
                            <button
                                type="button"
                                className="nb-close-hit"
                                onClick={closeFromBack}
                                aria-label="Close notebook by flipping the brown cover"
                            >
                                <span className="nb-close-hint">click to close ›</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {pageEls.map((el, i) => createPortal(pages[i], el, `page-${i}`))}
        </section>
    );
};