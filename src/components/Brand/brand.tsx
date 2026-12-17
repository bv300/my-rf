'use client';

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

interface Brand {
  name: string;
  img: string;
}

const brands: Brand[] = [
  { name: "Lumix", img: "https://media.raihsuite.com/RS0009/web/service/Canon.svg" },
  { name: "Insta360", img: "https://media.raihsuite.com/RS0009/web/service/download.jpg" },
  { name: "Fujifilm", img: "https://media.raihsuite.com/RS0009/web/service/Canon.svg" },
  { name: "Viltrox", img: "https://media.raihsuite.com/RS0009/web/service/download.jpg" },
  { name: "DJI", img: "https://media.raihsuite.com/RS0009/web/service/Canon.svg" },
  { name: "Sony", img: "https://media.raihsuite.com/RS0009/web/service/download.jpg" },
];

const BrandCarousel: React.FC = () => {
  return (
    <div className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-center text-sm font-bold tracking-[0.2em] text-gray-400 uppercase mb-12">
          Trusted by Top Brands
        </h2>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={40}
          slidesPerView={5}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 20 },
            640: { slidesPerView: 3, spaceBetween: 30 },
            1024:{ slidesPerView: 5, spaceBetween: 40 },
          }}
          className="w-full flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity duration-300"
        >
          {brands.map((brand, index) => (
            <SwiperSlide key={index} className="flex items-center justify-center">
              <div className="flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all duration-300">
                <img
                  src={brand.img}
                  alt={brand.name}
                  className="max-h-12 w-auto object-contain mix-blend-multiply"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/images/brands/default.png";
                  }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default BrandCarousel;