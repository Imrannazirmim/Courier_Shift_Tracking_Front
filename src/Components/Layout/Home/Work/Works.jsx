import { useEffect, useState } from "react";
import { FcShipped } from "react-icons/fc";

const url = "./data/work.json";
const Works = () => {
    const [workData, setWorkData] = useState([]);
    useEffect(() => {
        const loadingWorkData = async () => {
            try {
                const res = await fetch(url);
                const data = await res.json();
                setWorkData(data);
            } catch (error) {
                throw new Error(error);
            }
        };
        loadingWorkData();
    }, []);

    return (
        <>
            <section className="container mx-auto">
                <div className=" mx-8 mt-28 ">
                    <h2 className="text-2xl font-semibold mb-10 text-slate-700">How to Works</h2>
                </div>

                <div className="my-4 mx-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {workData?.map((work, index) => (
                        <div key={index} className="bg-white p-4 flex flex-col gap-4 rounded-xl">
                            <FcShipped size={40} />
                            <h2 className="text-xl font-semibold text-gray-700">{work.step}</h2>
                            <p className="text-sm text-slate-700 text-wrap">{work.description}</p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
};

export default Works;
