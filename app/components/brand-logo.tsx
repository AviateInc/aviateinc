import Image from "next/image";
import aviateLogo from "../../public/Aviate_logo.png";

export default function BrandLogo({
    splash = false,
    outlined = false,
}: {
    splash?: boolean;
    outlined?: boolean;
}) {
    return (
        <span
            className={`inline-flex max-w-full items-center justify-center rounded-[5px] bg-white leading-none dark:bg-transparent ${
                splash
                    ? "mb-4 w-[min(290px,80vw)] px-[22px] py-[18px] max-md:w-[260px] max-md:p-[18px]"
                    : "w-[190px] px-3 py-2.5 max-md:w-[130px] max-md:p-[7px] max-[380px]:w-[105px] max-[380px]:p-[5px]"
            }`}
        >
            <span
                className={`relative block w-full ${outlined ? "[--logo-outline:#d4af37] dark:[--logo-outline:#fff2c6] [filter:url(#aviate-header-outline)]" : ""}`}
            >
                {outlined && (
                    <svg aria-hidden="true" className="absolute size-0" focusable="false">
                        <defs>
                            <filter
                                id="aviate-header-outline"
                                x="-5%"
                                y="-5%"
                                width="110%"
                                height="110%"
                                colorInterpolationFilters="sRGB"
                            >
                                <feMorphology
                                    in="SourceAlpha"
                                    operator="dilate"
                                    radius="0.4"
                                    result="expanded"
                                />
                                <feComposite
                                    in="expanded"
                                    in2="SourceAlpha"
                                    operator="out"
                                    result="edge"
                                />
                                <feFlood floodColor="var(--logo-outline)" result="color" />
                                <feComposite in="color" in2="edge" operator="in" result="outline" />
                                <feMerge>
                                    <feMergeNode in="outline" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>
                    </svg>
                )}
                <Image
                    src={aviateLogo}
                    alt="Aviate Enterprises Incorporated"
                    className="block h-auto w-full dark:opacity-0"
                    sizes={splash ? "260px" : "(max-width: 767px) 130px, 190px"}
                    preload={splash}
                />
                <span
                    aria-hidden="true"
                    className="absolute inset-0 hidden bg-gold mask-contain mask-center mask-no-repeat dark:block"
                    style={{ maskImage: `url("${aviateLogo.src}")` }}
                />
            </span>
        </span>
    );
}
