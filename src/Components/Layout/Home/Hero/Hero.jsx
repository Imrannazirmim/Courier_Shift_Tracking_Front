import React from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import 'swiper/css';
import 'swiper/css/pagination';
import {Autoplay, Pagination} from 'swiper/modules';
import banner1 from "../../../../assets/banner/banner1.png";
import banner2 from "../../../../assets/banner/banner2.png";
import banner3 from "../../../../assets/banner/banner3.png";

const Hero = () => {
    const bannerImages = [
        {id: 1, image: banner1},
        {id: 2, image: banner2},
        {id: 3, image: banner3},
    ];

    return (
            <Swiper className="w-full"
                    autoplay
                    pagination={true} modules={[Pagination, Autoplay]}

            >
                {bannerImages?.map((item) => (
                        <SwiperSlide key={item.id}>
                            <img src={item.image} alt="banner image" className="w-full object-cover h-[70vh]  px-5"/>
                        </SwiperSlide>
                ))}
            </Swiper>
    );
};

export default Hero;
