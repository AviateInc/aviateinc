
import CallToAction from "../components/home/CallToAction";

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
            
            <section className="bg-zinc-500 p-10">
                <div className="p-10">
                    <h2 className="text-[#20376B] text-4xl text-center font-bold">
                        AVIATE ENTERPRISES, INC. IS YOUR SOLUTIONS PROVIDER
                    </h2>
                </div>
    
                <div className="flex flex-col md:flex-row justify-center items-center gap-10">
                    <div className="p-3 mt-3 flex flex-col justify-center items-center">
                        <div>
                            <h1 className="text-[#20376B] text-6xl font-bold">10+</h1>
                        </div>
                        <div>
                            <p>Years in Business</p>
                        </div>
                    </div>
                    
                    <div className="p-3 flex flex-col justify-start items-center text-center">
                        <div>
                            <h1 className="text-[#20376B] text-6xl font-bold italic">300+</h1>
                        </div>
                        <div>
                            <p>Government Agencies Served<br />(Federal, State, & Local)</p>
                        </div>
                        <p></p>
                    </div>
                    
                    <div className="p-3 mt-3 flex flex-col justify-start items-center">
                        <div>
                            <h1 className="text-[#20376B] text-6xl font-bold italic">10,000+</h1>
                        </div>
                        <div>
                            <p>Completed Contracts</p>
                        </div>
                    </div>
                    
                    <div className="p-3 mt-3 flex flex-col justify-start items-center">
                        <div>
                            <h1 className="text-[#20376B] text-6xl font-bold italic">38</h1>
                        </div>
                        <div>
                            <p>Full Time Employees</p>
                        </div>
                    </div>
                </div>
            </section>
           
            <section className="bg-blue-500 p-10">
                Section 5
            </section>
           
            <section className="bg-yellow-500 p-10">
                Section 6
            </section>

        </>
    );
}