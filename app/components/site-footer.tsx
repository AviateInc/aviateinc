import Link from "next/link";
import BrandLogo from "./brand-logo";
import Image from "next/image";
import dvbe from "../../public/DVBE_1792472.png";
import hubzone from "../../public/hubzone.png";
import naspo from "../../public/naspo-logo.svg";
import sdvosb from "../../public/SDVOSB.png";
import gsa from "../../public/NewGSALogo.png";

const year = new Date().getFullYear();

const footerLogos = [
    {
        name: "DVBE",
        image: dvbe,
        alt: "California Disabled Veteran Business Enterprise, supplier 1792472",
    },
    { name: "HUBZone", image: hubzone, alt: "HUBZone" },
    { name: "NASPO", image: naspo, alt: "National Association of State Procurement Officials" },
    { name: "SDVOSB", image: sdvosb, alt: "Service-Disabled Veteran-Owned Small Business" },
    { name: "GSA", image: gsa, alt: "GSA" },
];
export default function SiteFooter() {
    return (
        <footer className="bg-[#101c24] py-8 text-[#b6c5d0]">
            <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px] grid grid-cols-3 items-start gap-12 pt-4 pb-8 max-md:grid-cols-2 max-md:gap-8 max-[380px]:grid-cols-1">
                <div className="max-md:col-span-full">
                    <Link
                        className="no-underline underline-offset-4 hover:underline"
                        href="/"
                        aria-label="Aviate Enterprises home"
                    >
                        <BrandLogo />
                    </Link>
                    <p className="mt-4 text-sm leading-[1.9] tracking-normal text-[#b6c5d0]">
                        Veteran owned. Mission focused.
                        <br />
                        Your solutions provider.
                    </p>
                </div>
                <nav
                    className="grid grid-cols-1 gap-[.8rem] text-sm max-md:gap-4"
                    aria-label="Footer navigation"
                >
                    <Link className="no-underline underline-offset-4 hover:underline" href="/gsa">
                        GSA / CMAS
                    </Link>
                    <Link
                        className="no-underline underline-offset-4 hover:underline"
                        href="/partners"
                    >
                        Our partners
                    </Link>
                    <Link
                        className="no-underline underline-offset-4 hover:underline"
                        href="/stormbags-control-flooding"
                    >
                        Stormbags
                    </Link>
                    <Link
                        className="no-underline underline-offset-4 hover:underline"
                        href="/rusoh-fire-extinguishers"
                    >
                        Rusoh fire extinguishers
                    </Link>
                    <Link
                        className="no-underline underline-offset-4 hover:underline"
                        href="/request-a-quote"
                    >
                        Request a quote
                    </Link>
                    <Link
                        className="no-underline underline-offset-4 hover:underline"
                        href="/contact"
                    >
                        Contact us
                    </Link>
                </nav>
                <address className="flex flex-col gap-[.8rem] text-sm leading-[1.9] not-italic max-md:wrap-anywhere">
                    <a
                        className="no-underline underline-offset-4 hover:underline"
                        href="tel:+19169934000"
                    >
                        (916) 993-4000
                    </a>
                    <a
                        className="no-underline underline-offset-4 hover:underline"
                        href="mailto:sales@aviateinc.com"
                    >
                        sales@aviateinc.com
                    </a>
                    <span>
                        1418 N. Market Blvd
                        <br />
                        Sacramento, CA 95834
                    </span>
                </address>
            </div>
            <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] border-t border-[#304552] pt-6 pb-8 max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px]">
                <h2 className="mb-5 text-sm font-semibold tracking-[.12em] text-[#e3c263] uppercase">
                    Certifications &amp; procurement programs
                </h2>
                <ul
                    className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
                    aria-label="Certifications and procurement programs"
                >
                    {footerLogos.map(({ name, image, alt }) => (
                        <li key={name}>
                            <div className="flex h-32 items-center justify-center rounded-md bg-white p-4">
                                <Image
                                    src={image}
                                    alt={alt}
                                    className="h-full w-full object-contain"
                                    sizes="(min-width: 1024px) 190px, (min-width: 640px) 160px, 40vw"
                                />
                            </div>
                            <p className="mt-3 text-center text-sm font-medium text-[#c5d1d9]">
                                {name}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px] flex flex-wrap items-center justify-between gap-6 border-t border-[#304552] pt-6 text-[.8125rem] max-md:flex-col max-md:items-start">
                <p>© {year} Aviate Enterprises, Inc.</p>
                <a className="underline underline-offset-4" href="#main-content">
                    Back to top
                </a>
            </div>
        </footer>
    );
}
