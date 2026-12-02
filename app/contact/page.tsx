import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/page-layout";

export const metadata: Metadata = {
    title: "Contact Us | Aviate Enterprises, Inc.",
    description:
        "Contact Aviate Enterprises in Sacramento for procurement support and quote requests.",
};

export default function ContactPage() {
    return (
        <>
            <PageHero
                eyebrow="Contact us"
                title="Let’s talk about your mission."
                description="Have a product question, a procurement deadline, or a project in mind? Our team is here to help."
            />
            <section className="bg-surface py-16 max-md:py-12">
                <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px] grid gap-6 md:grid-cols-3">
                    <article className="flex min-w-0 flex-col items-start rounded-lg border border-line bg-surface p-8 max-[1000px]:p-6">
                        <p className="mb-4 text-[.8125rem] font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            Speak with our team
                        </p>
                        <h2 className="mb-4 text-2xl font-[550] leading-[1.25] tracking-[-.035em]">
                            Call Aviate
                        </h2>
                        <a
                            className="mb-5 max-w-full text-[1.0625rem] font-semibold wrap-anywhere text-accent underline underline-offset-[5px]"
                            href="tel:+19169934000"
                        >
                            (916) 993-4000
                        </a>
                        <p className="mb-5 last:mb-0 text-base leading-[1.8] text-muted">
                            Office hours: Monday–Friday,
                            <br />
                            7am–5pm Pacific.
                        </p>
                        <p className="text-sm leading-[1.8] text-muted mb-5 last:mb-0">
                            Fax: (916) 993-4010
                        </p>
                    </article>
                    <article className="flex min-w-0 flex-col items-start rounded-lg border border-line bg-surface p-8 max-[1000px]:p-6">
                        <p className="mb-4 text-[.8125rem] font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            Sales &amp; rush requests
                        </p>
                        <h2 className="mb-4 text-2xl font-[550] leading-[1.25] tracking-[-.035em]">
                            Email our team
                        </h2>
                        <a
                            className="mb-5 max-w-full text-[1.0625rem] font-semibold wrap-anywhere text-accent underline underline-offset-[5px]"
                            href="mailto:sales@aviateinc.com"
                        >
                            sales@aviateinc.com
                        </a>
                        <p className="mb-5 last:mb-0 text-base leading-[1.8] text-muted">
                            Share your product details, quantities, and deadlines so we can help.
                        </p>
                    </article>
                    <article className="flex min-w-0 flex-col items-start rounded-lg border border-line bg-surface p-8 max-[1000px]:p-6">
                        <p className="mb-4 text-[.8125rem] font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            Start your next project
                        </p>
                        <h2 className="mb-4 text-2xl font-[550] leading-[1.25] tracking-[-.035em]">
                            Request a quote
                        </h2>
                        <p className="mb-5 last:mb-0 text-base leading-[1.8] text-muted">
                            Bring your agency’s requirements to our procurement team.
                        </p>
                        <Link
                            className="inline-flex min-h-12 items-center justify-center rounded-md border border-transparent px-[1.4rem] text-[.9375rem] py-[.85rem] font-[650] no-underline transition-colors motion-reduce:transition-none bg-gold text-[#101c24] hover:bg-[#e5c55f] last:mt-auto"
                            href="/request-a-quote"
                        >
                            Prepare your request
                        </Link>
                    </article>
                </div>
            </section>
            <section className="py-16 max-md:py-12 border-t border-line bg-page">
                <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px] grid grid-cols-[1fr_1.2fr] items-start gap-16 max-[1000px]:gap-8 max-md:grid-cols-1">
                    <div>
                        <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            Sacramento, California
                        </p>
                        <h2 className="mb-4 text-[clamp(1.8rem,3vw,2.5rem)] font-[550] leading-[1.25] tracking-[-.035em]">
                            Local roots.
                            <br />
                            Mission focused support.
                        </h2>
                        <p className="max-w-[650px] text-base leading-[1.85] text-muted">
                            Connect with our office for sales assistance or to coordinate a visit or
                            warehouse delivery.
                        </p>
                    </div>
                    <div className="grid gap-6">
                        <article className="flex min-w-0 flex-col items-start rounded-lg border border-line bg-surface p-8 max-[1000px]:p-6">
                            <h3 className="mb-4 text-xl font-semibold leading-[1.4] tracking-[-.025em]">
                                Office
                            </h3>
                            <address className="mb-6 text-base leading-[1.85] text-muted not-italic">
                                1418 N. Market Blvd
                                <br />
                                Sacramento, CA 95834
                            </address>
                            <a
                                className="inline-block text-[.9375rem] font-[650] text-accent underline decoration-1 underline-offset-[6px] hover:decoration-2 last:mt-auto [&+a]:mt-4"
                                href="https://www.google.com/maps/search/?api=1&query=1418+N+Market+Blvd+Sacramento+CA+95834"
                            >
                                View office on map
                            </a>
                        </article>
                        <article className="flex min-w-0 flex-col items-start rounded-lg border border-line bg-surface p-8 max-[1000px]:p-6">
                            <h3 className="mb-4 text-xl font-semibold leading-[1.4] tracking-[-.025em]">
                                Warehouse
                            </h3>
                            <p className="mb-5 last:mb-0 text-base leading-[1.8] text-muted">
                                Our 8,000 square foot warehouse is located in McClellan’s Business
                                Park, McClellan, CA 95652.
                            </p>
                            <a
                                className="inline-block text-[.9375rem] font-[650] text-accent underline decoration-1 underline-offset-[6px] hover:decoration-2 last:mt-auto [&+a]:mt-4"
                                href="tel:+19169934000"
                            >
                                Call for delivery coordination
                            </a>
                        </article>
                    </div>
                </div>
            </section>
        </>
    );
}
