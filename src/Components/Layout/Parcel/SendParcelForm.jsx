import React from "react";
import { useWatch } from "react-hook-form";
import Input from "./Input.jsx";
import Select from "./Select.jsx";

const SendParcelForm = ({ regions, register, control, serviceCenter }) => {
    const selectRegion = useWatch({ control, name: "senderRegion" });

    const districtList = selectRegion
        ? serviceCenter.filter((c) => c.region === selectRegion).map((c) => c.district)
        : [];
    return (
        <>
            <span className="font-semibold">Sender Details</span>
            <section className="flex flex-col gap-4 mt-6 ">
                <Input label={`Sender Name`} name={`senderName`} register={register} placeholder="Sender Name" />
                <Input
                    type={`email`}
                    label={`Sender Email`}
                    name={`senderEmail`}
                    register={register}
                    placeholder="Sender Email"
                />
                <Input label={`Address`} name={`senderAddress`} register={register} placeholder="Sender Address" />
                <Input
                    type={`tel`}
                    label={`Sender Phone No`}
                    name={`senderNumber`}
                    register={register}
                    placeholder="Sender Phone No"
                />

                <Select label={`Your Region`} name={`senderRegion`} register={register}>
                    <option value={``}>Pick a region</option>
                    {regions?.map((r) => (
                        <option value={r} key={r}>
                            {r}
                        </option>
                    ))}
                </Select>

                {/*district select*/}
                <Select label={`Your District`} name={`senderDistrict`} register={register}>
                    <option value="">Pick a District</option>
                    {districtList.map((d) => (
                        <option value={d} key={d}>
                            {d}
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
export default SendParcelForm;
