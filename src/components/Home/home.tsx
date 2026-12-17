"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <section
      id="Home"
      className="relative w-full h-[60vh] md:h-screen flex items-center justify-center overflow-hidden bg-black"
    >      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          className="w-full h-full object-cover opacity-80"
          autoPlay
          muted
          loop
          playsInline
        >
          <source
            src="https://media.raihsuite.com/RS0009/home-vdi.mp4"
            type="video/mp4"
          />
        </video>
        {/* Minimal dark overlay for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40"></div>
      </div>

      {/* Minimal Content */}
      <div className="relative z-10 max-w-4xl mx-auto mt-40 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white mb-6 drop-shadow-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}   >
          Capture Perfection. Create Without Limits.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-gray-200 mb-10 font-light drop-shadow-md text-white"
        >
          Premium cameras and lenses tailored for visual storytelling.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 "
        >
          {/* <button className="w-full sm:w-auto bg-white text-black px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 hover:bg-gray-100 flex items-center justify-center gap-2">
            Explore Rentals <FiArrowRight />
          </button>
          <button className="w-full sm:w-auto bg-transparent border border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition-colors">
            Shop Used Deals
          </button> */}
        </motion.div>
      </div>
    </section>
  );
}