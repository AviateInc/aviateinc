import Image from "next/image";
import VIB from "../../../public/VIB_TND.png";

export default function HeroComponent() {
    return (
        <section className="flex flex-col md:flex-row items-center justify-center md:px-24 md:py-12 bg-white">
            <div className="rounded-lg overflow-hidden shadow-lg md:w-1/2 md:mr-10">
                <Image
                    src={VIB}
                    alt="VIB logo"
                />
            </div>

            <div className="md:p-10 max-w-3xl">
                <h3 className="text-[#d4af37] text-xl font-bold">
                    ABOUT OUR FOUNDER AND PRESIDENT
                </h3>

                <h1 className="text-[#20376B] text-3xl font-black mt-3">
                    Timothy P. Devine, Lt. Col. USAF (Ret.)
                </h1>

                <p className="text-black font-semibold text-justify mt-6 ">
                    Lt. Col. Timothy P. Devine USAF (Ret.), founded Aviate Enterprises, Inc. in 2014 after 25 years of military service and 7 active deployments. His vast experience in aviation, bioenvironmental engineering, the intelligence community, the nuclear industry, occupational safety and health, and servicing Government contracts, led him to found Aviate Enterprises, Inc. with the goal of supporting our Government agencies. We are a VAR (Value-Added-Reseller) for many manufacturers and distributors and look forward to working with you on your procurement goals!
                </p>
            </div>
        </section>
    );
}