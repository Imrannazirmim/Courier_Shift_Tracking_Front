import React from "react";
import Input from "./Input.jsx";
import Select from "./Select.jsx";
import { useWatch } from "react-hook-form";

const ReceiveParcelForm = ({ regions, register, control, serviceCenter }) => {
    const selectedRegion = useWatch({ control, name: "receiverRegion" });
    const districtList = selectedRegion
        ? serviceCenter.filter((c) => c.region === selectedRegion).map((d) => d.district)
        : [];
    return (
        <>
            <span className="font-semibold">Receiver Details</span>
            <section className="flex flex-col gap-4 mt-6">
                <Input label="Receiver Name" name="receiverName" register={register} placeholder="Receiver Name" />
                <Input
                    type="email"
                    label="Receiver Email"
                    name="receiverEmail"
                    register={register}
                    placeholder="Receiver Email"
                />

                <Input
                    label="Receiver Address"
                    name="receiverAddress"
                    register={register}
                    placeholder="Receiver Address"
                />

                <Input
                    type="tel"
                    label="Receiver Contact No"
                    name="receiverNumber"
                    register={register}
                    placeholder="Receiver Contact No"
                />

                <Select label="Select Region" name="receiverRegion" register={register}>
                    <option value="">Pick a Region</option>
                    {regions?.map((region, index) => (
                        <option value={region} key={index}>
                            {region}
                        </option>
                    ))}
                </Select>

                <Select label="Select District" name="receiverDistrict" register={register}>
                    <option value="">Pick a District</option>
                    {districtList?.map((region, index) => (
                        <option value={region} key={index}>
                            {region}
                        </option>
                    ))}
                </Select>

                <div className="flex flex-col gap-1">
                    <label htmlFor="pickup">Pickup Instruction</label>
                    <textarea
                        className="py-2 resize-none px-6 rounded-xl border border-gray-300"
                        name="pickup"
                        id="pickup"
                        cols="10"
                        placeholder="Pickup Instruction"
                        rows="5"
                    ></textarea>
                </div>
            </section>
        </>
    );
};
export default ReceiveParcelForm;
