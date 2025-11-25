import React, { useState } from "react";
import { faqs } from "./FaqData";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const Faq = () => {
      const [openIndex, setOpenIndex] = useState(null);

      const toggleFAQ = (index) => {
            setOpenIndex(openIndex === index ? null : index);
      };
      return (
            <section className="container mx-auto my-32">
                  <div className="flex flex-col gap-4 text-center">
                        <h2 className="text-3xl">Frequently Asked Question (FAQ)</h2>
                        <p className="text-sm text-wrap px-10">
                              Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper
                              alignment, reduce pain, ans strengthen your body with ease!
                        </p>
                  </div>
                  <div className="mx-auto mt-10">
                        {faqs.map((faq, index) => (
                              <div
                                    key={index}
                                    className="border-b border-gray-300 py-4 cursor-pointer"
                                    onClick={() => toggleFAQ(index)}
                              >
                                    <div className="flex justify-between items-center">
                                          <h3 className="text-gray-800 font-medium">{faq.question}</h3>
                                          {openIndex === index ? <FiChevronUp /> : <FiChevronDown />}
                                    </div>
                                    {openIndex === index && <p className="text-gray-600 mt-2">{faq.answer}</p>}
                              </div>
                        ))}
                  </div>
            </section>
      );
};

export default Faq;
