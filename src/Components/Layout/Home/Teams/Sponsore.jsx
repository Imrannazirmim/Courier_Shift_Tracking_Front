import React from 'react'
import Marquee from "react-fast-marquee";

import brand1 from '../../../../assets/brands/amazon.png'
import brand2 from '../../../../assets/brands/casio.png'
import brand3 from '../../../../assets/brands/moonstar.png'
import brand4 from '../../../../assets/brands/randstad.png'
import brand5 from '../../../../assets/brands/star.png'
import brand6 from '../../../../assets/brands/start_people.png'

const Sponsore = () => {

    const brands = [
        {id: 1, image: brand1},
        {id: 2, image: brand2},
        {id: 3, image: brand3},
        {id: 4, image: brand4},
        {id: 5, image: brand5},
        {id: 6, image: brand6}
    ]

    return (
            <section className="my-16 mx-6">
                <Marquee
                        speed={60}
                        pauseOnHover={true}
                        gradient={true}
                        gradientWidth={80}
                        className="flex items-center"
                >
                    {brands.map((item) => (
                            <div
                                    key={item.id}
                                    className="mx-10 flex items-center transition-all duration-300 hover:scale-110 hover:opacity-90"
                            >
                                <img
                                        src={item.image}
                                        alt="brand logo"
                                        // className="h-20 w-auto object-contain "
                                />
                            </div>
                    ))}
                </Marquee>
            </section>
    )
}

export default Sponsore
