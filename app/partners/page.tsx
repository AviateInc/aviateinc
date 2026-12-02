import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import grainger from "../../public/partners/grainger.jpg";
import textron from "../../public/partners/textron.png";
import sika from "../../public/partners/sika.png";
import tennant from "../../public/partners/tennant.jpg";
import ferguson from "../../public/partners/ferguson.svg";
import garrattCallahan from "../../public/partners/garratt-callahan.webp";
import crown from "../../public/partners/crown.png";
import polaris from "../../public/partners/polaris.png";
import graybar from "../../public/partners/graybar.png";
import bobcat from "../../public/partners/bobcat.png";
import dupont from "../../public/partners/dupont.png";
import tdSynnex from "../../public/partners/td-synnex.png";
import cushman from "../../public/partners/cushman.png";
import staples from "../../public/partners/staples.png";
import medline from "../../public/partners/medline.png";
import { PageCta, PageHero } from "../components/page-layout";

export const metadata: Metadata = {
    title: "Our Partners | Aviate Enterprises, Inc.",
    description: "Explore Aviate’s network of product and equipment partners across industries.",
};

const partnerLogos: Record<string, StaticImageData> = {
    Grainger: grainger,
    "Textron Aviation": textron,
    Sika: sika,
    Tennant: tennant,
    Ferguson: ferguson,
    "Garratt-Callahan": garrattCallahan,
    Crown: crown,
    Polaris: polaris,
    Graybar: graybar,
    Bobcat: bobcat,
    DuPont: dupont,
    "TD SYNNEX": tdSynnex,
    Cushman: cushman,
    Staples: staples,
    Medline: medline,
};

const partners = [
    [
        "Grainger",
        "Maintenance & operations",
        "Industrial supplies, tools, safety, and facility maintenance.",
    ],
    ["Textron Aviation", "Aviation", "Aircraft solutions for a range of missions."],
    [
        "Sika",
        "Building materials",
        "Roofing, flooring, bonding, sealing, and construction materials.",
    ],
    ["Tennant", "Cleaning equipment", "Floor scrubbers, sweepers, extractors, and vacuums."],
    ["Ferguson", "Facility systems", "Plumbing, HVAC, waterworks, and building supplies."],
    ["Garratt-Callahan", "Water treatment", "Industrial water treatment products and services."],
    ["Crown", "Material handling", "Forklifts, reach trucks, pallet trucks, and stackers."],
    [
        "Polaris",
        "Government vehicles",
        "Off-road vehicles for government and defense applications.",
    ],
    [
        "Graybar",
        "Electrical & networking",
        "Electrical, lighting, communications, and connectivity products.",
    ],
    ["Bobcat", "Grounds & construction", "Loaders, excavators, tractors, and mowing equipment."],
    ["DuPont", "Building science", "Materials for building envelopes and infrastructure."],
    [
        "TD SYNNEX",
        "Technology solutions",
        "Endpoint, infrastructure, networking, software, and technology services.",
    ],
    ["Cushman", "Utility vehicles", "Personnel transport, utility haulers, and burden carriers."],
    ["Staples", "Workplace supplies", "Office, furniture, technology, and workspace essentials."],
    ["Medline", "Medical supplies", "Medical products and supply chain support."],
];

export default function PartnersPage() {
    return (
        <>
            <PageHero
                eyebrow="Our partners"
                title="Strong relationships. Broader possibilities."
                description="A network of manufacturers and suppliers helping us find the right solution for your project."
            />
            <section className="bg-surface py-16 max-md:py-12">
                <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px]">
                    <div className="mb-10 flex items-end justify-between gap-8 max-md:flex-col max-md:items-start max-md:gap-5">
                        <div>
                            <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                                Across industries
                            </p>
                            <h2 className="text-[clamp(2rem,3vw,2.75rem)] font-[550] leading-[1.2] tracking-[-.04em]">
                                Expertise for every kind of mission.
                            </h2>
                        </div>
                        <p className="max-w-[340px] text-base leading-[1.8] text-muted max-md:max-w-none">
                            Tell us what you need. Our team can help with product selection and
                            sourcing.
                        </p>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {partners.map(([name, category, description]) => (
                            <article
                                className="flex min-w-0 flex-col items-start rounded-lg border border-line bg-surface p-8 max-[1000px]:p-6 border-t-2 border-t-gold"
                                key={name}
                            >
                                <div
                                    className={`mb-6 flex h-32 w-full items-center justify-center rounded-md p-5 ${name === "Ferguson" ? "bg-[#101c24]" : "bg-white"}`}
                                >
                                    <Image
                                        src={partnerLogos[name]}
                                        alt={`${name} logo`}
                                        className="h-full w-full object-contain"
                                        sizes="(min-width: 1024px) 260px, (min-width: 768px) 240px, 75vw"
                                    />
                                </div>
                                <p className="mb-4 text-[.8125rem] font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                                    {category}
                                </p>
                                <h3 className="mb-4 text-[1.6rem] font-semibold leading-[1.4] tracking-[-.025em]">
                                    {name}
                                </h3>
                                <p className="text-base leading-[1.8] text-muted">{description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
            <PageCta title="Find your next solution with Aviate." />
        </>
    );
}
