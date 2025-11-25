// import React from "react";
import bgImage1 from "../../../../assets/location-merchant.png";
import bgImage2 from "../../../../assets/be-a-merchant-bg.png";

const Merchant = () => {
      return (
            <section className="bg-[#03373D] container mx-auto my-16  rounded-2xl">
                  <img src={bgImage2} alt="bg image" className="w-full bg-no-repeat object-cover" />
                  <div className="flex items-center   w-[80%] mx-auto">
                        <div className="flex flex-col mb-10 gap-5 ">
                              <h3 className="text-4xl font-semibold text-slate-300 pr-32">Merchant and Customer Satisfaction is Our First Priority</h3>
                              <p className="text-slate-300 text-sm">
                                    We offer the lowest delivery charge with highest value along with 100% safety of
                                    your product. Pathoo courier deliveris your parcels in every corner of Bangladesh
                                    right on time.
                              </p>
                              <div className="flex gap-6">
                                    <button className="py-2 px-6 bg-[#caeb66] hover:bg-amber-300 rounded-3xl">Become a Merchant</button>
                                    <button className="py-2 px-6 border border-[#caeb66] text-slate-300 rounded-2xl">Earn with ZapShift Courier</button>
                              </div>
                        </div>
                        <div className="mb-16 hidden lg:block">
                              <img src={bgImage1} alt="bg image" className="w-full object-cover" />
                        </div>
                  </div>
            </section>
      );
};

export default Merchant;
