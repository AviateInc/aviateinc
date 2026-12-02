import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import rusohLogo from "../../public/Rusoh-Logo-1.png";
import { PageCta, PageHero } from "../components/page-layout";

export const metadata: Metadata = {
    title: "Rusoh Fire Extinguishers | Aviate Enterprises, Inc.",
    description:
        "Learn about the Rusoh ELIMINATOR Series and contact Aviate for product information.",
};

export default function RusohPage() {
    return (
        <>
            <PageHero
                eyebrow="Fire preparedness"
                title="Ready when it matters most."
                description="Discover the Rusoh ELIMINATOR: a multipurpose, reloadable dry chemical fire extinguisher with self-service features."
                aside={
                    <div className="flex min-h-[220px] flex-col items-center justify-center gap-8 rounded-lg border border-[#d7e0e6] bg-white px-6 py-10 text-[#425463]">
                        <Image
                            src={rusohLogo}
                            alt="Rusoh"
                            className="h-auto w-[220px] max-w-full rounded-md bg-zinc-800 p-2 object-contain"
                            sizes="220px"
                        />
                        <span className="text-center text-sm">ELIMINATOR Series</span>
                    </div>
                }
            />
            <section className="bg-surface py-16 max-md:py-12">
                <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px]">
                    <div className="mb-10 flex items-end justify-between gap-8 max-md:flex-col max-md:items-start max-md:gap-5">
                        <div>
                            <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                                A different approach
                            </p>
                            <h2 className="text-[clamp(2rem,3vw,2.75rem)] font-[550] leading-[1.2] tracking-[-.04em]">
                                Explore the ELIMINATOR Series.
                            </h2>
                        </div>
                        <p className="max-w-[340px] text-base leading-[1.8] text-muted max-md:max-w-none">
                            Talk with our team about product selection, quantities, and your
                            facility’s requirements.
                        </p>
                    </div>
                    <div className="grid gap-6 md:grid-cols-3">
                        <article className="flex min-w-0 flex-col items-start rounded-lg border border-line bg-surface p-8 max-[1000px]:p-6">
                            <p className="mb-4 text-[.8125rem] font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                                On-demand pressure
                            </p>
                            <h3 className="mb-4 text-xl font-semibold leading-[1.4] tracking-[-.025em]">
                                Pressurized when needed
                            </h3>
                            <p className="mb-5 last:mb-0 text-base leading-[1.8] text-muted">
                                The ELIMINATOR is pressurized when activated, rather than being
                                continuously stored under pressure.
                            </p>
                        </article>
                        <article className="flex min-w-0 flex-col items-start rounded-lg border border-line bg-surface p-8 max-[1000px]:p-6">
                            <p className="mb-4 text-[.8125rem] font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                                Serviceability
                            </p>
                            <h3 className="mb-4 text-xl font-semibold leading-[1.4] tracking-[-.025em]">
                                Reloadable design
                            </h3>
                            <p className="mb-5 last:mb-0 text-base leading-[1.8] text-muted">
                                Self-service features offer an alternative approach to extinguisher
                                maintenance and reloading.
                            </p>
                        </article>
                        <article className="flex min-w-0 flex-col items-start rounded-lg border border-line bg-surface p-8 max-[1000px]:p-6">
                            <p className="mb-4 text-[.8125rem] font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                                Agent readiness
                            </p>
                            <h3 className="mb-4 text-xl font-semibold leading-[1.4] tracking-[-.025em]">
                                Rusoh wheel system
                            </h3>
                            <p className="mb-5 last:mb-0 text-base leading-[1.8] text-muted">
                                The wheel system is designed to fluff the extinguishing agent as
                                part of the product’s maintenance process.
                            </p>
                        </article>
                    </div>
                </div>
            </section>
            <section className="py-16 max-md:py-12 border-t border-line bg-page">
                <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px] grid grid-cols-[1fr_1.2fr] items-start gap-16 max-[1000px]:gap-8 max-md:grid-cols-1">
                    <div>
                        <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            Know your requirements
                        </p>
                        <h2 className="mb-4 text-[clamp(1.8rem,3vw,2.5rem)] font-[550] leading-[1.25] tracking-[-.035em]">
                            The right information.
                            <br />A prepared team.
                        </h2>
                    </div>
                    <div className="space-y-4 text-base leading-[1.9] text-muted">
                        <p>
                            Some states require third-party maintenance or licensing. Ask your
                            Aviate sales representative and local fire official about the
                            requirements for your location.
                        </p>
                        <p>
                            Contact us for product information and guidance on the options available
                            for your facility.
                        </p>
                        <Link
                            className="inline-flex min-h-12 items-center justify-center rounded-md border border-transparent px-[1.4rem] text-[.9375rem] py-[.85rem] font-[650] no-underline transition-colors motion-reduce:transition-none bg-gold text-[#101c24] hover:bg-[#e5c55f] mt-7"
                            href="/request-a-quote"
                        >
                            Ask about Rusoh
                        </Link>
                    </div>
                </div>
            </section>
            <PageCta title="Bring your fire preparedness questions." />
        </>
    );
}
