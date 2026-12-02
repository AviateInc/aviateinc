import type { Metadata } from "next";
import { PageCta, PageHero } from "../components/page-layout";

export const metadata: Metadata = {
    title: "GSA & CMAS | Aviate Enterprises, Inc.",
    description:
        "Connect with Aviate’s GSA and CMAS specialists for government procurement support.",
};

export default function GsaPage() {
    return (
        <>
            <PageHero
                eyebrow="GSA & CMAS"
                title="Procurement expertise. Mission ready."
                description="Explore government contract options with a team that understands your purchasing goals."
                aside={
                    <div className="rounded-lg border border-t-[3px] border-line border-t-gold bg-surface p-8">
                        <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            GSA Multiple Award Schedule
                        </p>
                        <strong className="block text-[clamp(1.2rem,2vw,1.75rem)] font-semibold tracking-[-.025em] wrap-anywhere text-ink">
                            47QMCA20D000U
                        </strong>
                        <p className="my-4 text-base leading-[1.8] text-muted">
                            Connect with our contracts specialists for product coverage and
                            purchasing support.
                        </p>
                        <a
                            className="inline-block text-[.9375rem] font-[650] text-accent underline decoration-1 underline-offset-[6px] hover:decoration-2"
                            href="mailto:GSA@aviateinc.com"
                        >
                            GSA@aviateinc.com
                        </a>
                    </div>
                }
            />
            <section className="bg-surface py-16 max-md:py-12">
                <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px] grid gap-6 md:grid-cols-2">
                    <article className="flex min-w-0 flex-col items-start rounded-lg border border-line bg-surface p-8 max-[1000px]:p-6">
                        <p className="mb-4 text-[.8125rem] font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            Federal purchasing
                        </p>
                        <h2 className="mb-4 text-2xl font-[550] leading-[1.25] tracking-[-.035em]">
                            GSA Multiple Award Schedule
                        </h2>
                        <p className="mb-5 last:mb-0 text-base leading-[1.8] text-muted">
                            Aviate supports federal procurement through its GSA MAS. Product areas
                            include automotive, hardware, janitorial, hospitality, and office
                            supplies.
                        </p>
                        <a
                            className="inline-block text-[.9375rem] font-[650] text-accent underline decoration-1 underline-offset-[6px] hover:decoration-2 last:mt-auto [&+a]:mt-4"
                            href="https://www.gsaadvantage.gov/"
                        >
                            Visit GSA Advantage!
                        </a>
                    </article>
                    <article className="flex min-w-0 flex-col items-start rounded-lg border border-line bg-surface p-8 max-[1000px]:p-6">
                        <p className="mb-4 text-[.8125rem] font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            California purchasing
                        </p>
                        <h2 className="mb-4 text-2xl font-[550] leading-[1.25] tracking-[-.035em]">
                            California Multiple Award Schedules
                        </h2>
                        <p className="mb-5 last:mb-0 text-base leading-[1.8] text-muted">
                            Discuss CMAS product and manufacturer options with our team. We can help
                            identify the agreement that fits your requirements.
                        </p>
                        <a
                            className="inline-block text-[.9375rem] font-[650] text-accent underline decoration-1 underline-offset-[6px] hover:decoration-2 last:mt-auto [&+a]:mt-4"
                            href="mailto:CMAS@aviateinc.com"
                        >
                            CMAS@aviateinc.com
                        </a>
                    </article>
                </div>
            </section>
            <section className="py-16 max-md:py-12 border-t border-line bg-page">
                <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px] grid grid-cols-[1fr_1.2fr] items-start gap-16 max-[1000px]:gap-8 max-md:grid-cols-1">
                    <div>
                        <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            Company information
                        </p>
                        <h2 className="mb-4 text-[clamp(1.8rem,3vw,2.5rem)] font-[550] leading-[1.25] tracking-[-.035em]">
                            Details for your procurement team.
                        </h2>
                        <p className="max-w-[650px] text-base leading-[1.85] text-muted">
                            Contact our specialists to confirm current contract coverage, pricing,
                            and documentation.
                        </p>
                    </div>
                    <dl className="border-t border-line">
                        <div className="grid grid-cols-2 gap-6 border-b border-line py-5 text-base leading-[1.7] max-md:grid-cols-1 max-md:gap-2">
                            <dt className="text-muted">SAM Unique Entity ID</dt>
                            <dd className="m-0 font-semibold wrap-anywhere">XZ2XCSGEQME5</dd>
                        </div>
                        <div className="grid grid-cols-2 gap-6 border-b border-line py-5 text-base leading-[1.7] max-md:grid-cols-1 max-md:gap-2">
                            <dt className="text-muted">CAGE code</dt>
                            <dd className="m-0 font-semibold wrap-anywhere">7BCA8</dd>
                        </div>
                        <div className="grid grid-cols-2 gap-6 border-b border-line py-5 text-base leading-[1.7] max-md:grid-cols-1 max-md:gap-2">
                            <dt className="text-muted">California DVBE / SB-PW supplier</dt>
                            <dd className="m-0 font-semibold wrap-anywhere">1792472</dd>
                        </div>
                        <div className="grid grid-cols-2 gap-6 border-b border-line py-5 text-base leading-[1.7] max-md:grid-cols-1 max-md:gap-2">
                            <dt className="text-muted">Phone</dt>
                            <dd className="m-0 font-semibold wrap-anywhere">
                                <a className="underline underline-offset-4" href="tel:+19169934000">
                                    (916) 993-4000
                                </a>
                            </dd>
                        </div>
                    </dl>
                </div>
            </section>
            <PageCta title="Bring us your procurement goals." />
        </>
    );
}
