import React from "react";
import { useParams } from "react-router";
import UseAxiosSecure from "../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";

const Payment = () => {
    const { parcelId } = useParams();
    const axiosSecure = UseAxiosSecure();

    const { isLoading, data: parcel = [] } = useQuery({
        queryKey: ["parcels", parcelId],
        queryFn: async () => {
            const res = await axiosSecure.get(`/parcels/${parcelId}`);
            return res.data;
        },
    });

    const handlePayment = async()=>{
        const paymentInfo = {
            cost: parcel.cost,
            parcelId: parcel._id,
            senderEmail: parcel.senderEmail,
            parcelName: parcel.parcelName
        }
        const res = await axiosSecure.post(`/create-checkout-session`, paymentInfo);
        window.location.assign(res.data.url)
        
    }

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-10">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    return (
        <div>
            <h2>
                Please Pay: ${parcel.cost} for: {parcel.parcelName}
            </h2>
            <button onClick={handlePayment} className="btn">Pay</button>
        </div>
    );
};

export default Payment;
