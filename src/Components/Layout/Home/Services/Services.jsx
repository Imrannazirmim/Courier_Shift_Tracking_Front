import { useEffect, useState } from "react";
import { FcCustomerSupport } from "react-icons/fc";

const url = "./data/services.json";
const Services = () => {
    const [serviceData, setServiceData] = useState([]);

    useEffect(() => {
        const loadingService = async () => {
            try {
                const res = await fetch(url);
                const data = await res.json();
                setServiceData(data);
            } catch (err) {
                throw new Error(err);
            }
        };
        loadingService();
    }, []);

    return (
        <section className="bg-[#03373d] flex flex-col gap-8  mt-16 mx-6 p-10  rounded-2xl">
            <div className="flex items-center justify-center flex-col text-center gap-4">
                <h2 className="text-3xl font-semibold text-slate-200">Our Services</h2>
                <p className="text-sm text-slate-200 ">
                    Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle.
                    From personal packages to business shipments — we deliver on time, every time.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {serviceData?.map((item, index) => (
                    <div
                        key={index}
                        className="bg-white flex flex-col items-center gap-4 rounded-2xl p-4"
                    >
                        <div className="bg-pink-100 rounded-full p-2">
                            <FcCustomerSupport size={40} />
                        </div>
                        <h3 className="text-slate-700 font-semibold">{item.title}</h3>
                        <p className="text-sm text-center text-wrap text-slate-700">
                            {item.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};
export default Services;
