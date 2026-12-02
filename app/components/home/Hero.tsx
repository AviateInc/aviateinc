import Image from "next/image";
import Link from "next/link";
import VIB from "../../../public/VIB_TND.png";

export default function HeroComponent() {
    return (
        <section
            className="border-t border-line bg-page bg-[radial-gradient(ellipse_at_5%_0,color-mix(in_srgb,var(--gold)_7%,transparent),transparent_60%)] pt-18 max-md:pt-11"
            id="about"
        >
            <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px]">
                <div className="grid grid-cols-[1.1fr_1fr] items-center gap-16 max-[1100px]:gap-8 max-md:grid-cols-1">
                    <div>
                        <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            <span className="mr-3 inline-block h-0.5 w-8 bg-current align-middle" />
                            Your solutions provider
                        </p>
                        <h1 className="text-[clamp(2.8rem,4.6vw,4.2rem)] font-[650] leading-[1.13] tracking-[-.055em] max-md:text-[clamp(2.6rem,9vw,3.75rem)]">
                            Your mission.
                            <br />
                            <span className="text-accent">Our commitment.</span>
                        </h1>
                        <p className="my-[1.7rem] max-w-[490px] text-lg leading-[1.85] text-muted">
                            The products you need. The expertise to deliver. We help government
                            agencies meet procurement goals and keep their missions moving.
                        </p>
                        <div className="my-8 flex flex-wrap gap-3">
                            <Link
                                href="/request-a-quote"
                                className="inline-flex min-h-12 items-center justify-center rounded-md border border-transparent px-[1.4rem] text-[.9375rem] py-[.85rem] font-[650] no-underline transition-colors motion-reduce:transition-none bg-gold text-[#101c24] hover:bg-[#e5c55f]"
                            >
                                Request a quote
                            </Link>
                            <a
                                href="#solutions"
                                className="inline-flex min-h-12 items-center justify-center rounded-md border px-[1.4rem] text-[.9375rem] py-[.85rem] font-[650] no-underline transition-colors motion-reduce:transition-none border-line bg-transparent text-ink hover:border-accent hover:bg-surface-soft"
                            >
                                Explore our solutions
                            </a>
                        </div>
                        <div className="flex flex-wrap gap-4 text-[.8125rem] font-[650] tracking-[.08em] text-muted">
                            <span className="not-first:border-l not-first:border-line not-first:pl-4">
                                SDVOSB
                            </span>
                            <span className="not-first:border-l not-first:border-line not-first:pl-4">
                                DVBE
                            </span>
                            <span className="not-first:border-l not-first:border-line not-first:pl-4">
                                HUBZone
                            </span>
                        </div>
                    </div>
                    <figure className="relative m-0 overflow-hidden rounded-[10px] bg-[#101c24] shadow-[0_20px_60px_#0002] max-md:mt-4">
                        <Image
                            className="block h-auto w-full"
                            src={VIB}
                            alt="Aviate Enterprises representatives at a VIB Network event"
                            sizes="(min-width: 1024px) 44vw, 100vw"
                            preload
                        />
                        <figcaption className="flex flex-col gap-1 border-t-2 border-gold px-6 py-[1.15rem] text-[.9375rem] text-[#e3c263]">
                            <span className="last:text-[#c5d1d9]">Service is our foundation.</span>
                            <span className="last:text-[#c5d1d9]">
                                Partnership is our strength.
                            </span>
                        </figcaption>
                    </figure>
                </div>
                <div className="mt-16 grid grid-cols-[1fr_1.65fr] gap-16 border-t border-line pt-12 pb-16 max-md:mt-10 max-md:grid-cols-1 max-md:gap-8 max-md:py-10">
                    <div>
                        <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            Our founder &amp; president
                        </p>
                        <h2 className="text-[1.75rem] font-semibold leading-[1.3] tracking-[-.025em]">
                            Timothy P. Devine
                        </h2>
                        <p className="mt-2 text-base text-muted">Lt. Col. USAF (Ret.)</p>
                    </div>
                    <div className="space-y-4 text-base leading-[1.9] text-muted">
                        <p>
                            After 25 years of military service and seven active deployments, Timothy
                            P. Devine founded Aviate Enterprises, Inc. in 2014 to support our
                            government agencies.
                        </p>
                        <p>
                            His experience spans aviation, bioenvironmental engineering,
                            intelligence, the nuclear industry, occupational safety and health, and
                            government contracting. Today, we work with manufacturers and
                            distributors as a value-added reseller to help you achieve your
                            procurement goals.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
