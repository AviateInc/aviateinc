
import CallToAction from "../components/home/CallToAction";
import SolutionsProvider from "../components/home/SolutionsProvider";

export default function HomePage() {
    return (
        <>
            <section className="bg-amber-500 p-10">
                Section 1
            </section>

            <CallToAction />
            
            <section className="bg-white p-10">
                Section 3
            </section>
            
            <SolutionsProvider />
           
            <section className="bg-blue-500 p-10">
                Section 5
            </section>
           
            <section className="bg-yellow-500 p-10">
                Section 6
            </section>

        </>
    );
}