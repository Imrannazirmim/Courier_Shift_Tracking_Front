import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const ReviewCard = ({ item }) => {
      return (
            <div className="bg-white rounded-2xl p-8  max-w-md">
                  {/* Quote Icon */}
                  <FaQuoteLeft className="text-teal-300 text-3xl mb-4" />

                  {/* Review Text */}
                  <p className="text-gray-700 text-sm leading-relaxed mb-6">{item.review}</p>

                  {/* Divider */}
                  <div className="border-t border-dashed border-gray-300 mb-6"></div>

                  {/* User Info */}
                  <div className="flex items-center gap-4">
                        <img
                              src={item.user_photoURL}
                              alt={item.userName}
                              className="w-12 h-12 rounded-full bg-teal-700"
                        />
                        <div>
                              <h4 className="text-gray-900 font-semibold text-base">{item.userName}</h4>
                              <p className="text-gray-500 text-sm">{item.userTitle}</p>
                        </div>
                  </div>
            </div>
      );
};

export default ReviewCard;