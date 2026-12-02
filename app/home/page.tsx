import HeroComponent from "../components/home/Hero";
import CallToAction from "../components/home/CallToAction";
import SolutionsProvider from "../components/home/SolutionsProvider";
import RainsComponent from "../components/home/Rains";

export default function HomePage() {
    return (
        <>
            <HeroComponent />
            <CallToAction />
            <RainsComponent />
            <SolutionsProvider />
            <section
                className="border-t border-line bg-surface-soft py-16 max-md:py-12"
                id="contact"
            >
                <div className="mx-auto w-[calc(100%_-_3rem)] max-w-[1200px] max-md:w-[calc(100%_-_2.5rem)] max-md:max-w-[600px] grid grid-cols-2 items-center gap-16 max-md:grid-cols-1 max-md:gap-8">
                    <div>
                        <p className="mb-4 text-sm font-[650] leading-[1.6] tracking-[.14em] uppercase text-accent">
                            Let’s get to work
                        </p>
                        <h2 className="text-[clamp(2rem,3vw,2.75rem)] font-[550] leading-[1.2] tracking-[-.04em]">
                            Tell us what your
                            <br />
                            mission needs.
                        </h2>
                        <p className="mt-6 max-w-[450px] text-base leading-[1.8] text-muted">
                            Connect with our team for help finding the right products and
                            procurement solutions.
                        </p>
                    </div>
                    <div className="flex flex-col items-start gap-4 border-l border-line pl-16 max-md:border-t max-md:border-l-0 max-md:pt-8 max-md:pl-0">
                        <a
                            className="text-[clamp(1.1rem,2vw,1.5rem)] tracking-[-.025em] wrap-anywhere hover:text-accent max-md:text-xl"
                            href="tel:+19169934000"
                        >
                            (916) 993-4000
                        </a>
                        <a
                            className="text-[clamp(1.1rem,2vw,1.5rem)] tracking-[-.025em] wrap-anywhere hover:text-accent max-md:text-xl"
                            href="mailto:sales@aviateinc.com"
                        >
                            sales@aviateinc.com
                        </a>
                        <span className="mt-2 text-sm text-muted">Aviate Enterprises, Inc.</span>
                    </div>
                </div>
            </section>
        </>
    );
}
