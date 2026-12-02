import Link from "next/link";
import type { ReactNode } from "react";

export function PageHero({
    eyebrow,
    title,
    description,
    aside,
}: {
    eyebrow: string;
    title: string;
    description: string;
    aside?: ReactNode;
}) {
    return (
        <section className="border-y border-line bg-page bg-[radial-gradient(ellipse_at_top_left,color-mix(in_srgb,var(--gold)_7%,transparent),transparent_65%)] pt-8 pb-16 max-md:pt-6 max-md:pb-12">
            <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px]">
                <nav
                    className="mb-12 flex flex-wrap items-center gap-3 text-sm text-muted max-md:mb-8"
                    aria-label="Breadcrumb"
                >
                    <Link className="underline underline-offset-4" href="/">
                        Home
                    </Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">{eyebrow}</span>
                </nav>
                <div
                    className={
                        aside
                            ? "grid grid-cols-[1.5fr_1fr] items-center gap-16 max-[1000px]:gap-8 max-md:grid-cols-1"
                            : "max-w-[800px]"
                    }
                >
                    <div>
                        <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            {eyebrow}
                        </p>
                        <h1 className="max-w-[800px] text-[clamp(2.5rem,4.5vw,3.8rem)] font-semibold leading-[1.12] tracking-[-.05em] text-balance max-md:text-[clamp(2.25rem,8vw,3.25rem)]">
                            {title}
                        </h1>
                        <p className="mt-6 max-w-[690px] text-lg leading-[1.9] text-muted">
                            {description}
                        </p>
                    </div>
                    {aside}
                </div>
            </div>
        </section>
    );
}

export function PageCta({
    title = "Let’s find the right solution.",
    description = "Talk with our team about your products, project requirements, and procurement goals.",
}: {
    title?: string;
    description?: string;
}) {
    return (
        <section className="border-t border-line bg-surface-soft py-12">
            <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px] flex items-center justify-between gap-12 max-[1000px]:flex-col max-[1000px]:items-start max-[1000px]:gap-6">
                <div className="max-w-[650px]">
                    <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                        Your mission. Our commitment.
                    </p>
                    <h2 className="mb-4 text-[clamp(1.8rem,3vw,2.5rem)] font-[550] leading-[1.25] tracking-[-.035em]">
                        {title}
                    </h2>
                    <p className="text-base leading-[1.8] text-muted">{description}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <Link
                        className="inline-flex min-h-12 items-center justify-center rounded-md border border-transparent px-[1.4rem] text-[.9375rem] py-[.85rem] font-[650] no-underline transition-colors motion-reduce:transition-none bg-gold text-[#101c24] hover:bg-[#e5c55f] whitespace-nowrap"
                        href="/request-a-quote"
                    >
                        Request a quote
                    </Link>
                    <Link
                        className="inline-flex min-h-12 items-center justify-center rounded-md border px-[1.4rem] text-[.9375rem] py-[.85rem] font-[650] no-underline transition-colors motion-reduce:transition-none border-line bg-transparent text-ink hover:border-accent hover:bg-surface-soft whitespace-nowrap"
                        href="/contact"
                    >
                        Contact our team
                    </Link>
                </div>
            </div>
        </section>
    );
}
