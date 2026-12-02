import Link from "next/link";

const stats = [
    ["10+", "Years in business"],
    ["300+", "Government agencies served"],
    ["10,000+", "Completed contracts"],
    ["38", "Full time employees"],
];

export default function SolutionsProvider() {
    return (
        <section className="border-t border-line bg-page py-20 max-md:py-14" id="solutions">
            <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px]">
                <div className="mb-10 flex items-end justify-between gap-8 max-md:flex-col max-md:items-start max-md:gap-5">
                    <div>
                        <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            Built on service
                        </p>
                        <h2 className="text-[clamp(2rem,3vw,2.75rem)] font-[550] leading-[1.2] tracking-[-.04em]">
                            One partner.
                            <br />
                            More possibilities.
                        </h2>
                    </div>
                    <p className="max-w-[340px] text-base leading-[1.8] text-muted max-md:max-w-none">
                        From sourcing the right products to navigating contract vehicles, Aviate is
                        your solutions provider.
                    </p>
                </div>
                <dl className="mb-12 grid grid-cols-4 gap-8 border-b border-line pt-8 pb-12 max-md:grid-cols-2 max-md:gap-x-5 max-md:gap-y-10">
                    {stats.map(([value, label]) => (
                        <div className="flex flex-col-reverse gap-3" key={label}>
                            <dt className="text-[.9375rem] text-muted">{label}</dt>
                            <dd className="m-0 text-[clamp(2.25rem,3.6vw,3.5rem)] font-[550] leading-none tracking-[-.05em] text-accent">
                                {value}
                            </dd>
                        </div>
                    ))}
                </dl>
                <div className="grid grid-cols-3 gap-12 max-md:grid-cols-1 max-md:gap-10">
                    <article className="flex flex-col items-start">
                        <span
                            className="mb-6 text-[2rem] leading-none text-accent"
                            aria-hidden="true"
                        >
                            ＋
                        </span>
                        <h3 className="mb-4 text-xl font-semibold tracking-[-.025em]">
                            Products &amp; procurement
                        </h3>
                        <p className="mb-6 text-base leading-[1.8] text-muted">
                            Connect with our team for MRO, medical, office, janitorial, and other
                            agency supply needs.
                        </p>
                        <Link
                            href="/request-a-quote"
                            className="inline-block text-[.9375rem] font-[650] text-accent underline decoration-1 underline-offset-[6px] hover:decoration-2 mt-auto"
                        >
                            Tell us what you need
                        </Link>
                    </article>
                    <article className="flex flex-col items-start">
                        <span
                            className="mb-6 text-[2rem] leading-none text-accent"
                            aria-hidden="true"
                        >
                            ≡
                        </span>
                        <h3 className="mb-4 text-xl font-semibold tracking-[-.025em]">
                            GSA &amp; CMAS
                        </h3>
                        <p className="mb-6 text-base leading-[1.8] text-muted">
                            Explore the contract vehicles and manufacturer relationships that
                            support your procurement process.
                        </p>
                        <Link
                            href="/gsa"
                            className="inline-block text-[.9375rem] font-[650] text-accent underline decoration-1 underline-offset-[6px] hover:decoration-2 mt-auto"
                        >
                            Explore contract options
                        </Link>
                    </article>
                    <article className="flex flex-col items-start">
                        <span
                            className="mb-6 text-[2rem] leading-none text-accent"
                            aria-hidden="true"
                        >
                            ◇
                        </span>
                        <h3 className="mb-4 text-xl font-semibold tracking-[-.025em]">
                            Logistics &amp; delivery
                        </h3>
                        <p className="mb-6 text-base leading-[1.8] text-muted">
                            Talk with us about material consolidation, storage, and delivery for
                            your next project.
                        </p>
                        <a
                            href="mailto:sales@aviateinc.com"
                            className="inline-block text-[.9375rem] font-[650] text-accent underline decoration-1 underline-offset-[6px] hover:decoration-2 mt-auto"
                        >
                            Discuss your project
                        </a>
                    </article>
                </div>
            </div>
        </section>
    );
}
