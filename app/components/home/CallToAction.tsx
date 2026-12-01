import Link from "next/link";

export default function CallToAction() {
    return (
        <section className="bg-zinc-800 p-10 flex flex-col items-center justify-center">
            <div className="max-w-6xl text-center">
                <h1 className="text-[#d4af37] text-5xl text-center font-bold">
                    WE KNOW GOVERNMENT CONTRACTING
                </h1>
                <p className="text-center mt-8 font-semibold">
                    Our team knows you have deadlines to meet and missions to accomplish.
                </p>
                <p className="text-center mt-8 font-semibold">
                    Aviate Enterprises, Inc. proudly supports agency contracts as a fully certified Federal Service-Disabled-Veteran-Owned-Small Business <strong className="text-[#d4af37]">SDVOSB</strong> , State Disabled-Veteran-Owned-Enterprise <strong className="text-[#d4af37]">DVBE</strong> , and <strong className="text-[#d4af37]">HUBZone</strong> certified.
                </p>
                <h3 className="text-[#d4af37] text-center font-bold text-2xl mt-8">
                    OUR EXPERTS ARE HERE TO HELP
                </h3>
                
                <Link href="/request-a-quote">
                    <button className="bg-[#d4af37] text-black font-bold mt-8 py-2 px-4 rounded-2xl hover:bg-[#b8860b] hover:text-zinc-700 cursor-pointer hover:scale-105 transition-all duration-700">
                        Request a Quote
                    </button>
                </Link>
            </div>
        </section>
    );
}
