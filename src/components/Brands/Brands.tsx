"use client";

import { motion } from "framer-motion";

const brands = [
  {
    name: "Sony",
    logo: "https://media.raihsuite.com/RS0009/web/products/sony.png",
  },
  {
    name: "Canon",
    logo: "https://media.raihsuite.com/RS0009/web/products/Canon-Logo-log.png    ",
  },
  {
    name: "Nikon",
    logo: "https://media.raihsuite.com/RS0009/web/products/nikon.jpg",
  },
  {
    name: "Lumix",
    logo: "https://media.raihsuite.com/RS0009/web/products/lumix-logo-png-transparent.png    ",
  },
  {
    name: "Panasonic",
    logo: "https://media.raihsuite.com/RS0009/web/products/Panasonic-logo%20(1).jpg",
  },
  {
    name: "Fujifilm",
    logo: "https://media.raihsuite.com/RS0009/web/products/Fujifilm-logo (2).jpg",
  },
  {
    name: "Insta360",
    logo: "https://media.raihsuite.com/RS0009/web/products/Insta360-Logo (1).jpg    ",
  },
  {
    name: "DJI",
    logo: "https://media.raihsuite.com/RS0009/web/products/dji-logo-0.png    ",
  },
];

export default function BrandsMarquee() {
  return (
    <div className="py-12 bg-white border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-8">
        <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
          Professional Gear From
        </p>
      </div>

      <div className="flex relative items-center">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex gap-20 items-center whitespace-nowrap"
        >
          {[...brands, ...brands].map((brand, index) => (
            <img
              key={index}
              src={brand.logo}
              alt={brand.name}
              className="h-10 md:h-12 object-contain transition duration-300"
            />
          ))}
        </motion.div>

        {/* Gradient Fade */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>
      </div>
    </div>
  );
}