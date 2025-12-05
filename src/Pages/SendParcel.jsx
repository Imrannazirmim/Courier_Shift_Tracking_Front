import React from "react";
import ParcelForm from "../Components/Layout/Parcel/ParcelForm";

const SendParcel = () => {
    return (
            <>
                <main className="container mx-auto mt-10 bg-white text-slate-700 rounded-2xl p-20">
                    <div className="flex flex-col ">
                        <h2 className="text-3xl font-semibold">Send your parcel</h2>
                        <span className="text-xl font-semibold mt-14 mb-5">Enter your parcel details</span>
                    </div>
                    <hr className="text-gray-300"/>
                    <div className="mt-10">
                        <ParcelForm/>
                    </div>
                </main>
            </>
    );
};

export default SendParcel;
