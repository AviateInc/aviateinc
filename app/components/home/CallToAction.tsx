import Link from "next/link";

export default function CallToAction() {
    return (
        <section className="bg-[#101c24] py-16 text-slate-50 max-md:py-12">
            <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px] grid grid-cols-2 items-start gap-20 max-md:grid-cols-1 max-md:gap-8">
                <div className="text-base leading-[1.9] text-[#becdd7] [&>p+p]:mt-4">
                    <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-[#e3c263]">
                        Experience that works for you
                    </p>
                    <h2 className="text-[clamp(2rem,3vw,2.75rem)] font-[550] leading-[1.2] tracking-[-.04em] text-slate-50">
                        We know government
                        <br />
                        contracting.
                    </h2>
                </div>
                <div className="text-base leading-[1.9] text-[#becdd7] [&>p+p]:mt-4">
                    <p>
                        Your team has deadlines to meet and missions to accomplish. Our experts are
                        here to help.
                    </p>
                    <p>
                        Aviate Enterprises, Inc. supports agency contracts as a certified
                        Service-Disabled Veteran-Owned Small Business (SDVOSB), Disabled Veteran
                        Business Enterprise (DVBE), and HUBZone business.
                    </p>
                    <Link
                        href="/gsa"
                        className="inline-block text-[.9375rem] font-[650] text-[#e3c263] underline decoration-1 underline-offset-[6px] hover:decoration-2 mt-6"
                    >
                        Explore GSA &amp; CMAS
                    </Link>
                </div>
            </div>
        </section>
    );
}
