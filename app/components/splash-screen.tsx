"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import BrandLogo from "./brand-logo";

export default function SplashScreen({ children }: { children: ReactNode }) {
    const [visible, setVisible] = useState(false);
    const content = useRef<HTMLDivElement>(null);
    const skip = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }
        const frame = requestAnimationFrame(() => setVisible(true));
        return () => cancelAnimationFrame(frame);
    }, []);

    useEffect(() => {
        if (!visible) {
            return;
        }
        const page = content.current;
        const previousOverflow = document.body.style.overflow;
        const previousFocus = document.activeElement;
        document.body.style.overflow = "hidden";
        if (page) {
            page.inert = true;
        }
        skip.current?.focus({ preventScroll: true });
        const timer = window.setTimeout(() => setVisible(false), 3500);
        const media = matchMedia("(prefers-reduced-motion: reduce)");
        const stopMotion = () => {
            if (media.matches) {
                setVisible(false);
            }
        };
        media.addEventListener("change", stopMotion);
        return () => {
            clearTimeout(timer);
            media.removeEventListener("change", stopMotion);
            document.body.style.overflow = previousOverflow;
            if (page) {
                page.inert = false;
            }
            if (previousFocus instanceof HTMLElement && previousFocus !== document.body) {
                previousFocus.focus({ preventScroll: true });
            } else {
                page?.focus({ preventScroll: true });
            }
        };
    }, [visible]);

    return (
        <>
            <div ref={content} tabIndex={-1} className="flex min-h-svh flex-col outline-none">
                {children}
            </div>
            {visible && (
                <div
                    className="fixed inset-0 z-100 flex animate-splash-reveal flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#203746,#101c24_70%)] px-6 py-8 text-center text-slate-50 motion-reduce:animate-none"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="splash-title"
                    aria-describedby="splash-description"
                    onKeyDown={(event) => {
                        if (event.key === "Escape") {
                            setVisible(false);
                        }
                        if (event.key === "Tab") {
                            event.preventDefault();
                            skip.current?.focus();
                        }
                    }}
                >
                    <BrandLogo splash />
                    <h2
                        className="mt-6 mb-4 text-[clamp(2.25rem,6vw,3.5rem)] font-medium tracking-[-.04em]"
                        id="splash-title"
                    >
                        Ready for takeoff.
                    </h2>
                    <p className="text-base text-[#c6d3dc]" id="splash-description">
                        Your mission. Our commitment.
                        <span className="sr-only">
                            {" "}
                            The website will appear automatically in a few seconds.
                        </span>
                    </p>
                    <div
                        className="relative mt-8 h-40 w-full max-w-[680px] before:absolute before:right-[10%] before:bottom-2.5 before:left-[10%] before:h-0.5 before:bg-[repeating-linear-gradient(90deg,#d4af3760_0_20px,transparent_20px_45px)] before:content-[''] after:absolute after:right-0 after:bottom-5 after:left-0 after:h-px after:bg-[linear-gradient(90deg,transparent,#6f8492,transparent)] after:content-['']"
                        aria-hidden="true"
                    >
                        <svg
                            className="absolute bottom-[25px] left-[10%] w-[180px] animate-takeoff motion-reduce:animate-none"
                            viewBox="0 0 240 100"
                            fill="none"
                        >
                            <path
                                d="m16 62-9-37h16l28 34 111-2c15 0 33 3 44 10l20 12c5 3 4 8-3 9L43 88 9 75 4 64Z"
                                fill="#f1f5f9"
                            />
                            <path d="m86 71-29-57h19l62 58m-22 8-35 18H63l22-18" fill="#d4af37" />
                            <path d="m18 58-5-27h8l22 27Z" fill="#d4af37" />
                            <path d="m186 65 15 3 10 7h-22Z" fill="#101c24" />
                            <path
                                d="M57 68h5m9 0h5m9 0h5m9 0h5m9 0h5m9 0h5m9 0h5m9 0h5m9 0h5"
                                stroke="#334155"
                                strokeWidth="4"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>
                    <div
                        className="mt-6 h-0.5 w-full max-w-[260px] overflow-hidden bg-white/12"
                        aria-hidden="true"
                    >
                        <span className="block h-full w-full origin-left animate-splash-progress bg-gold motion-reduce:animate-none" />
                    </div>
                    <button
                        ref={skip}
                        type="button"
                        className="mt-4 min-h-11 cursor-pointer rounded-full border border-[#536875] px-4 py-2 text-sm text-[#e1e9ee] hover:bg-white/10 focus-visible:outline-[#e3c263]"
                        onClick={() => setVisible(false)}
                    >
                        Skip intro
                    </button>
                </div>
            )}
        </>
    );
}
