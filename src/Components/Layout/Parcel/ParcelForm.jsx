import { useForm } from "react-hook-form";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";
import UseAxiosSecure from "../../../Hooks/useAxiosSecure.jsx";
import ReceiveParcelForm from "./ReceiveParcelForm.jsx";
import SendParcelForm from "./SendParcelForm.jsx";

const ParcelForm = () => {
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm();
    const axiosSecure = UseAxiosSecure();
    const serviceCenter = useLoaderData();
    const regions = [...new Set(serviceCenter.map((c) => c.region))];
    const navigate = useNavigate()

    const handleParcelSendForm = (data) => {
        const isDocument = data.parcelType === "document";
        const isSameDistrict = data.senderDistrict === data.receiverDistrict;
        const parcelWeight = parseFloat(data.parcelWeight);
        let cost = 0;
        if (isDocument) {
            cost = isSameDistrict ? 60 : 80;
        } else {
            if (parcelWeight < 3) {
                cost = isSameDistrict ? 110 : 150;
            } else {
                const minCharge = isSameDistrict ? 110 : 150;
                const extraWeight = parcelWeight - 3;
                const extraCharge = isSameDistrict ? extraWeight * 40 : extraWeight * 40 + 40;
                cost = minCharge + extraCharge;
            }
        }
        data.cost = cost;
        Swal.fire({
            title: "Confirm Booking",
            text: `Total parcel cost: ${cost} TK. Do you want to proceed?`,
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#4CAF50",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, confirm booking",
            cancelButtonText: "Cancel",
        }).then((result) => {
            if (result.isConfirmed) {
                //save the data database

                axiosSecure.post("/parcels", data).then((res) => {
                    if(res.data.insertedId){
                        navigate('/dashboard/my-parcels')
                        Swal.fire({
                            position: "top-end",
                            icon: 'success',
                            title: 'Parcel has created. Please Pay',
                            showConfirmButton: false,
                            timer: 2500,
                        })
                    }
                });

                
            }
        });
    };
    return (
        <form onSubmit={handleSubmit(handleParcelSendForm)}>
            <div className="flex gap-12 items-center">
                <label htmlFor="document" className="flex items-center gap-2 cursor-pointer">
                    <input
                        type="radio"
                        name="document"
                        {...register("parcelType")}
                        value="document"
                    />
                    Document
                </label>
                <label htmlFor="non-document" className="flex items-center gap-2 cursor-pointer">
                    <input
                        type="radio"
                        name="non-document"
                        {...register("parcelType")}
                        value="non-document"
                    />
                    Non-Document
                </label>
            </div>
            <section className="mt-10">
                <div className="flex  flex-col md:flex-row gap-10">
                    <div className="flex-1 flex-col">
                        <label htmlFor="parcel-name">Parcel Name</label>
                        <input
                            {...register("parcelName")}
                            type="text"
                            className="w-full py-2 px-6 rounded-xl border border-gray-300"
                            placeholder="Parcel Name"
                        />
                    </div>
                    <div className="flex-1 flex-col">
                        <label htmlFor="parcel-name">Parcel Weight (KG)</label>
                        <input
                            {...register("parcelWeight")}
                            type="number"
                            className="w-full py-2 px-6 rounded-xl border border-gray-300"
                            placeholder="Parcel Weight (KG)"
                        />
                    </div>
                </div>
                <hr className="text-gray-300 mt-10" />
                <div className="flex flex-col md:flex-row mt-10 gap-10">
                    <div className="flex-1">
                        <SendParcelForm
                            errors={errors}
                            control={control}
                            serviceCenter={serviceCenter}
                            register={register}
                            regions={regions}
                        />
                    </div>
                    <div className="flex-1">
                        <ReceiveParcelForm
                            errors={errors}
                            control={control}
                            serviceCenter={serviceCenter}
                            register={register}
                            regions={regions}
                        />
                    </div>
                </div>
            </section>
            <div className="mt-10">
                <h2 className="text-sm font-semibold">Pickup Time 4pm-7pm Approx.</h2>
                <button className="py-2 px-8 rounded-xl bg-[#caeb66] hover:bg-[#bcd666] cursor-pointer mt-4">
                    Proceed to Confirm Booking
                </button>
            </div>
        </form>
    );
};
export default ParcelForm;
