import React, { useEffect, useState } from "react";
import ReviewCard from "./ReviewCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import image from "../../../../assets/customer-top.png";

const url = `./data/reviews.json`;
const Review = () => {
      const [reviewUsers, setReviewUsers] = useState([]);
      const [loading, setLoading] = useState(true);

      useEffect(() => {
            const loadingReview = async () => {
                  setLoading(true);
                  try {
                        const res = await fetch(url);
                        const data = await res.json();
                        setReviewUsers(data);
                  } catch (error) {
                        throw new Error(error.message);
                  } finally {
                        setLoading(false);
                  }
            };
            loadingReview();
      }, []);

      if (loading) return <span>Loading.....</span>;

      return (
            <>
                  <section className="flex flex-col mt-32 gap-4 items-center justify-center">
                        <img src={image} alt="" />
                        <h2 className="text-3xl text-slate-800">What our customers are sayings</h2>
                        <p className="text-center text-sm text-wrap py-2 px-10">
                              Enhace posture, mobility, and well-being effortlessly with Posture Pro. Achievve proper
                              alignement, reduce pain, and strengthen your body with ease!
                        </p>
                  </section>
                  <Swiper
                        className="container mx-auto py-12"
                        effect={"coverflow"}
                        grabCursor={true}
                        centeredSlides={true}
                        slidesPerView={3}
                        coverflowEffect={{
                              rotate: 50,
                              stretch: 0,
                              depth: 100,
                              modifier: 1,
                              slideShadows: true,
                        }}
                        autoplay
                        pagination={true}
                        modules={[EffectCoverflow, Pagination, Autoplay]}
                  >
                        {reviewUsers?.map((item) => (
                              <SwiperSlide className="my-12">
                                    <ReviewCard key={item.id} item={item} />
                              </SwiperSlide>
                        ))}
                  </Swiper>
            </>
      );
};

export default Review;
