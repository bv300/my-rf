"use client";

import { motion } from "framer-motion";
import { FiCamera, FiAperture, FiVideo, FiBatteryCharging } from "react-icons/fi";

export default function CategoriesSection() {
  return (
    <section className="py-24 bg-[#FAFAFA] border-t border-gray-200" id="Categories">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-16 gap-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Explore Our Hub
          </h2>
          <p className="text-gray-500 max-w-md">
            From vintage DSLR builds to specialized cine-modules, we organized our vault for the modern creator.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[260px]">

          {/* 🔥 Mirrorless BIG */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="md:col-span-8 relative rounded-2xl overflow-hidden group cursor-pointer"
          >
            <img
              src="https://media.raihsuite.com/RS0009/web/products/Camera%20rig%20by%20the%20waterfront%20at%20twilight.png" alt="Mirrorless Tech"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

            <div className="relative z-10 p-10 flex flex-col justify-end h-full text-white">
              <FiVideo className="w-10 h-10 mb-4 text-white/80" />
              <span className="text-xs uppercase tracking-widest text-white/60">Top Rated</span>
              <h3 className="text-3xl font-black">Mirrorless Tech</h3>
              <p className="text-white/70 mt-2 max-w-sm">
                Compact powerhouses for hybrid creators.
              </p>
            </div>
          </motion.div>

          {/* 🔥 Cine Vertical */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="md:col-span-4 md:row-span-2 relative rounded-2xl overflow-hidden group cursor-pointer"
          >
            <img
              src="https://media.raihsuite.com/RS0009/web/products/cinle.png" alt="Cine Lenses"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
            />

            <div className="absolute inset-0 bg-black/70"></div>

            <div className="relative z-10 p-10 flex flex-col h-full text-white">
              <FiAperture className="w-10 h-10 mb-4 text-white/80" />
              <h3 className="text-3xl font-black mt-auto">Cine Lenses</h3>
              <p className="text-white/60 mt-2">
                True cinematic glass & depth.
              </p>
            </div>
          </motion.div>

          {/* DSLR */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="md:col-span-4 relative rounded-2xl overflow-hidden group cursor-pointer"
          >
            <img
              src="https://media.raihsuite.com/RS0009/web/products/Canon%20DSLR%20on%20rustic%20wood%20surface.png" alt="DSLR Classics"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
            />

            <div className="absolute inset-0 bg-black/70"></div>

            <div className="relative z-10 p-6 flex flex-col justify-center h-full">
  <FiCamera className="w-8 h-8 mb-3 text-white" /> 
  
  <h3 className="text-xl font-bold text-white/80">DSLR Classics</h3>
  <p className="text-white/80 text-sm">
    Reliable and timeless performance.
  </p>
</div>
          </motion.div>

          {/* Accessories */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="md:col-span-4 relative rounded-2xl overflow-hidden group cursor-pointer"
          >
            <img
              src="https://media.raihsuite.com/RS0009/web/products/Camera%20rig%20accessories%20on%20wooden%20surface.png" alt="Rig Essentials"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
            />

            <div className="absolute inset-0 bg-black/70"></div>

            <div className="relative z-10 p-6 flex flex-col justify-center h-full">
              <FiBatteryCharging className="w-8 h-8 mb-3 text-white text-brand-700" />
              <h3 className="text-xl font-bold text-white/80">Rig Essentials</h3>
              <p className="text-white/80 text-sm ">
                Lights, batteries, and gear kits.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}