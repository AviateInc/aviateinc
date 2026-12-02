import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import stormbagsLogo from "../../public/sb-wordmark-black.svg";
import { PageCta, PageHero } from "../components/page-layout";

export const metadata: Metadata = {
    title: "Stormbags Flood Protection | Aviate Enterprises, Inc.",
    description:
        "Explore Stormbags rapid deployment flood protection and Aviate’s demonstration videos.",
};

const videos = [
    ["Part 1", "Meet Stormbags", "Zitq8u9XWQk"],
    ["Part 2", "See the demonstration", "-HeULGmHxr4"],
    ["Part 3", "Continue the walkthrough", "4vJyzqxVWXA"],
];

export default function StormbagsPage() {
    return (
        <>
            <PageHero
                eyebrow="Flood preparedness"
                title="Be ready before the rain arrives."
                description="Prepare for flooding with rapid deployment STORMBAGS. Explore Aviate’s demonstrations and talk with our team about your facility’s needs."
                aside={
                    <div className="flex min-h-[220px] flex-col items-center justify-center gap-8 rounded-lg border border-[#d7e0e6] bg-white px-6 py-10 text-[#425463]">
                        <Image
                            src={stormbagsLogo}
                            alt="Stormbags"
                            className="h-auto w-[280px] max-w-full object-contain"
                            sizes="280px"
                        />
                        <span className="text-center text-sm">
                            Rapid deployment flood protection
                        </span>
                    </div>
                }
            />
            <section className="bg-surface py-16 max-md:py-12">
                <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px] grid grid-cols-[1fr_1.2fr] items-start gap-16 max-[1000px]:gap-8 max-md:grid-cols-1">
                    <div>
                        <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            Plan ahead
                        </p>
                        <h2 className="mb-4 text-[clamp(1.8rem,3vw,2.5rem)] font-[550] leading-[1.25] tracking-[-.035em]">
                            Make preparedness part of your mission.
                        </h2>
                    </div>
                    <div className="space-y-4 text-base leading-[1.9] text-muted">
                        <p>
                            From seasonal rains to severe weather, preparation starts with
                            understanding the products available to your team.
                        </p>
                        <p>
                            Watch the demonstrations below, then share your anticipated quantities,
                            locations, and timeline with Aviate.
                        </p>
                        <Link
                            className="inline-flex min-h-12 items-center justify-center rounded-md border border-transparent px-[1.4rem] text-[.9375rem] py-[.85rem] font-[650] no-underline transition-colors motion-reduce:transition-none bg-gold text-[#101c24] hover:bg-[#e5c55f] mt-7"
                            href="/request-a-quote"
                        >
                            Request Stormbags information
                        </Link>
                    </div>
                </div>
            </section>
            <section className="py-16 max-md:py-12 border-t border-line bg-page">
                <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px]">
                    <div className="mb-10 flex items-end justify-between gap-8 max-md:flex-col max-md:items-start max-md:gap-5">
                        <div>
                            <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                                See Stormbags in action
                            </p>
                            <h2 className="text-[clamp(2rem,3vw,2.75rem)] font-[550] leading-[1.2] tracking-[-.04em]">
                                Aviate’s video demonstrations.
                            </h2>
                        </div>
                        <p className="max-w-[340px] text-base leading-[1.8] text-muted max-md:max-w-none">
                            Watch all three demonstrations here, or open them on YouTube.
                        </p>
                    </div>
                    <div className="grid gap-6 lg:grid-cols-3">
                        {videos.map(([part, title, video]) => (
                            <article
                                key={video}
                                className="flex min-w-0 flex-col items-start rounded-lg border border-line bg-surface p-6 max-[1000px]:p-6"
                            >
                                <p className="mb-4 text-[.8125rem] font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                                    {part}
                                </p>
                                <h3 className="mb-4 text-xl font-semibold leading-[1.4] tracking-[-.025em]">
                                    {title}
                                </h3>
                                <iframe
                                    className="aspect-video min-h-[200px] w-full rounded-md border-0 bg-black"
                                    src={`https://www.youtube-nocookie.com/embed/${video}`}
                                    title={`${part}: Stormbags, Prevent Flooding Now!`}
                                    loading="lazy"
                                    allow="encrypted-media; picture-in-picture; fullscreen"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                                <a
                                    className="mt-4 inline-block text-sm font-[650] text-accent underline underline-offset-4 hover:decoration-2"
                                    href={`https://www.youtube.com/watch?v=${video}`}
                                    aria-label={`Watch ${part}: Stormbags, Prevent Flooding Now! on YouTube`}
                                >
                                    Watch on YouTube
                                </a>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
            <PageCta title="Prepare your facility for rainy weather." />
        </>
    );
}
