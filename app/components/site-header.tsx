"use client";

import Link from "next/link";
import { useRef } from "react";
import ThemeControl from "./theme-control";
import BrandLogo from "./brand-logo";
import { usePathname } from "next/navigation";

const links = [
    { href: "/#about", label: "About us" },
    { href: "/#solutions", label: "Our solutions" },
    { href: "/gsa", label: "GSA / CMAS" },
    { href: "/partners", label: "Partners" },
    { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
    const menu = useRef<HTMLDetailsElement>(null);
    const pathname = usePathname();
    const closeMenu = () => {
        if (menu.current) {
            menu.current.open = false;
        }
    };

    return (
        <header className="relative z-20 bg-surface">
            <div className="bg-[#101c24] text-sm text-[#c5d1d9]">
                <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px] flex min-h-[38px] items-center justify-between gap-4 py-[.45rem] max-md:justify-center max-md:text-xs">
                    <span className="text-[#e3c263] max-md:hidden">
                        Veteran owned. Mission focused.
                    </span>
                    <div className="flex flex-wrap gap-6 max-md:justify-center max-md:gap-[.85rem]">
                        <a
                            className="underline-offset-4 hover:text-white hover:underline"
                            href="tel:+19169934000"
                        >
                            (916) 993-4000
                        </a>
                        <a
                            className="underline-offset-4 hover:text-white hover:underline"
                            href="mailto:sales@aviateinc.com"
                        >
                            sales@aviateinc.com
                        </a>
                    </div>
                </div>
            </div>
            <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px] flex min-h-[104px] items-center justify-between gap-6 max-md:min-h-[86px] max-md:gap-3 max-[380px]:gap-2">
                <Link
                    href="/"
                    className="flex shrink-0 flex-col leading-none text-ink"
                    aria-label="Aviate Enterprises home"
                    onClick={closeMenu}
                >
                    <BrandLogo outlined />
                </Link>
                <nav
                    className="flex items-center gap-6 max-[1150px]:hidden"
                    aria-label="Main navigation"
                >
                    {links.map((link) => (
                        <Link
                            className="py-4 text-sm text-muted hover:text-accent aria-[current=page]:text-accent aria-[current=page]:underline aria-[current=page]:underline-offset-[6px]"
                            key={link.href}
                            href={link.href}
                            aria-current={pathname === link.href ? "page" : undefined}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <div className="flex items-center gap-4 max-md:gap-2">
                    <ThemeControl />
                    <Link
                        href="/request-a-quote"
                        className="inline-flex min-h-12 items-center justify-center rounded-md border border-transparent px-4 text-sm py-[.85rem] font-[650] no-underline transition-colors motion-reduce:transition-none bg-gold text-[#101c24] hover:bg-[#e5c55f] max-md:hidden"
                    >
                        Request a quote
                    </Link>
                    <details
                        ref={menu}
                        className="relative hidden max-[1150px]:block"
                        onKeyDown={(event) => {
                            if (event.key === "Escape") {
                                closeMenu();
                                menu.current?.querySelector("summary")?.focus();
                            }
                        }}
                        onBlur={(event) => {
                            if (!event.currentTarget.contains(event.relatedTarget)) {
                                closeMenu();
                            }
                        }}
                    >
                        <summary
                            className="flex size-11 cursor-pointer list-none flex-col items-center justify-center gap-[5px] rounded-md border border-line [&::-webkit-details-marker]:hidden"
                            aria-label="Navigation menu"
                        >
                            <span className="h-0.5 w-[18px] bg-ink" />
                            <span className="h-0.5 w-[18px] bg-ink" />
                            <span className="h-0.5 w-[18px] bg-ink" />
                        </summary>
                        <nav
                            className="absolute top-[calc(100%_+_1rem)] right-0 w-[min(290px,calc(100vw_-_3rem))] rounded-lg border border-line bg-surface p-2 shadow-[0_16px_40px_#0002]"
                            aria-label="Mobile navigation"
                        >
                            {links.map((link) => (
                                <Link
                                    className="block rounded px-4 py-[.85rem] text-base text-ink hover:bg-surface-soft aria-[current=page]:text-accent aria-[current=page]:underline aria-[current=page]:underline-offset-[6px]"
                                    key={link.href}
                                    href={link.href}
                                    aria-current={pathname === link.href ? "page" : undefined}
                                    onClick={closeMenu}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <Link
                                className="block rounded px-4 py-[.85rem] text-base text-ink hover:bg-surface-soft aria-[current=page]:text-accent aria-[current=page]:underline aria-[current=page]:underline-offset-[6px]"
                                href="/request-a-quote"
                                onClick={closeMenu}
                            >
                                Request a quote
                            </Link>
                        </nav>
                    </details>
                </div>
            </div>
        </header>
    );
}
