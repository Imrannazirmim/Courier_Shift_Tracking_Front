import { trackingData } from "./TrackingData";

const TrackingGuide = () => {
    return (
        <section className="space-y-6 p-4 container mx-auto">
            {trackingData?.map((item) => (
                <div key={item.id} className="bg-white flex  items-center gap-6 p-6 rounded-2xl  ">
                    <img src={item.icon} alt="tracking" className="w-32 h-32 object-contain" />

                    <div className="border-l-2 border-dashed border-gray-300 h-28"></div>

                    <div className="space-y-2 max-w-xl">
                        <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                </div>
            ))}
        </section>
    );
};

export default TrackingGuide;
