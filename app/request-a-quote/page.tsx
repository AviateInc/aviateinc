import type { Metadata } from "next";
import { PageHero } from "../components/page-layout";
import QuoteRequestForm from "../components/quote-request-form";

export const metadata: Metadata = {
    title: "Request a Quote | Aviate Enterprises, Inc.",
    description: "Prepare a quote request for Aviate’s procurement team.",
};

export default function RfqPage() {
    return (
        <>
            <PageHero
                eyebrow="Request a quote"
                title="Your next mission starts here."
                description="Tell us what you need, when you need it, and where it needs to go. Our team can help you find the right solution."
            />
            <section className="bg-surface py-16 max-md:py-12">
                <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px] grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] items-start gap-12 max-[1000px]:gap-8 max-md:grid-cols-1">
                    <QuoteRequestForm />
                    <aside className="grid gap-6">
                        <div className="flex min-w-0 flex-col items-start rounded-lg border border-line bg-surface p-8 max-[1000px]:p-6">
                            <p className="mb-4 text-[.8125rem] font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                                Help us help you
                            </p>
                            <h2 className="mb-4 text-2xl font-[550] leading-[1.25] tracking-[-.035em]">
                                A few details go a long way.
                            </h2>
                            <ul className="list-disc space-y-[.65rem] pl-5 text-base leading-[1.9] text-muted">
                                <li>Product names, manufacturer, and part numbers</li>
                                <li>Quantities and specifications</li>
                                <li>Quote deadline and delivery destination</li>
                                <li>Any contract or agency requirements</li>
                            </ul>
                        </div>
                        <div className="flex min-w-0 flex-col items-start rounded-lg border border-line bg-surface p-8 max-[1000px]:p-6">
                            <h3 className="mb-4 text-xl font-semibold leading-[1.4] tracking-[-.025em]">
                                Working to a deadline?
                            </h3>
                            <p className="mb-5 last:mb-0 text-base leading-[1.8] text-muted">
                                Contact our team directly for rush requests.
                            </p>
                            <a
                                className="inline-block text-[.9375rem] font-[650] text-accent underline decoration-1 underline-offset-[6px] hover:decoration-2 last:mt-auto [&+a]:mt-4"
                                href="tel:+19169934000"
                            >
                                (916) 993-4000
                            </a>
                            <a
                                className="inline-block text-[.9375rem] font-[650] text-accent underline decoration-1 underline-offset-[6px] hover:decoration-2 last:mt-auto [&+a]:mt-4"
                                href="mailto:sales@aviateinc.com"
                            >
                                sales@aviateinc.com
                            </a>
                        </div>
                        <p className="text-sm leading-[1.8] text-muted">
                            Prefer the existing online form?{" "}
                            <a
                                className="inline-block text-[.9375rem] font-[650] text-accent underline decoration-1 underline-offset-[6px] hover:decoration-2"
                                href="https://www.aviateinc.com/request-a-quote"
                            >
                                Use Aviate’s live quote form
                            </a>
                            .
                        </p>
                    </aside>
                </div>
            </section>
        </>
    );
}
