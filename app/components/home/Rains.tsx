import Image from "next/image";
import Link from "next/link";
import Stormbag from "../../../public/sb-wordmark-black.svg";
import Rusoh from "../../../public/Rusoh-Logo-1.png";
import Generac from "../../../public/generac-blue-logo.png";

const products = [
    {
        name: "Stormbags",
        category: "Flood protection",
        image: Stormbag,
        imageClass: "max-h-full h-auto w-60 max-w-full object-contain",
        description:
            "Be prepared for flooding with rapid deployment STORMBAGS. Protect your facilities when severe weather is on the horizon.",
        href: "/stormbags-control-flooding",
        link: "Explore Stormbags",
    },
    {
        name: "Rusoh",
        category: "Fire preparedness",
        image: Rusoh,
        imageClass:
            "max-h-full h-auto w-[175px] max-w-full rounded-md bg-zinc-800 p-2 object-contain",
        description:
            "Be ready when it matters. Discover the Rusoh ELIMINATOR Series and find the right fire extinguisher for your team.",
        href: "/rusoh-fire-extinguishers",
        link: "Explore Rusoh",
    },
    {
        name: "Generac",
        category: "Backup power",
        image: Generac,
        imageClass: "max-h-full h-auto w-[220px] max-w-full object-contain",
        description:
            "Plan for outages with standby and mobile generators, light towers, and mobile battery energy storage systems.",
        href: "/request-a-quote",
        link: "Ask about backup power",
    },
];

export default function RainsComponent() {
    return (
        <section className="bg-surface py-20 max-md:py-14" id="preparedness">
            <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px]">
                <div className="mb-10 flex items-end justify-between gap-8 max-md:flex-col max-md:items-start max-md:gap-5">
                    <div>
                        <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            Prepared for what’s ahead
                        </p>
                        <h2 className="text-[clamp(2rem,3vw,2.75rem)] font-[550] leading-[1.2] tracking-[-.04em]">
                            Ready for rain, fire,
                            <br />
                            and severe weather.
                        </h2>
                    </div>
                    <p className="max-w-[340px] text-base leading-[1.8] text-muted max-md:max-w-none">
                        Practical solutions to protect your people, facilities, and operations.
                    </p>
                </div>
                <div className="grid grid-cols-3 gap-6 max-md:grid-cols-1">
                    {products.map((product) => (
                        <article
                            className="flex flex-col overflow-hidden rounded-lg border border-line bg-page"
                            key={product.name}
                        >
                            <div className="flex h-[150px] shrink-0 items-center justify-center border-b border-line bg-white p-6 max-md:h-[140px]">
                                <Image
                                    src={product.image}
                                    alt={`${product.name} logo`}
                                    className={product.imageClass}
                                    sizes="(min-width: 768px) 240px, 70vw"
                                />
                            </div>
                            <div className="flex flex-1 flex-col items-start p-7 max-[1100px]:p-5 max-md:p-6">
                                <p className="mb-2 text-xs font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                                    {product.category}
                                </p>
                                <h3 className="mb-3 text-2xl font-semibold tracking-[-.025em]">
                                    {product.name}
                                </h3>
                                <p className="mb-6 text-base leading-[1.8] text-muted">
                                    {product.description}
                                </p>
                                <Link
                                    href={product.href}
                                    className="inline-block text-[.9375rem] font-[650] text-accent underline decoration-1 underline-offset-[6px] hover:decoration-2 mt-auto"
                                >
                                    {product.link}
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
