"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="AboutUs" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Image Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center lg:justify-start"
          >
            {/* The Arch Image */}
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-t-[250px] overflow-hidden border-b-0">
              <Image
                src="https://media.raihsuite.com/RS0009/about-us.jpeg"
                alt="Photographer"
                fill
                className="object-cover grayscale" // Canva-yil black & white shade aanu
              />
            </div>
            
            {/* Overlapping Camera - Removed white box & shadow for clean Canva look */}
            <div className="absolute -bottom-6 right-0 lg:right-4 w-[240px] md:w-[280px] z-10">
              <div className="relative aspect-video">
                <Image
                  src="https://media.raihsuite.com/RS0009/cam-about.png"
                  alt="Camera Equipment"
                  width={300}
                  height={200}
                  className="object-contain drop-shadow-2xl" 
                />
              </div>
            </div>
          </motion.div>

          {/* Content Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-start lg:pl-10" // Text left-aligned aaki
          >
            {/* Top Border Label */}
            <div className="w-full flex justify-center mb-6">
               <div className="border-y-[1.5px] border-gray-300 py-1 px-10">
                <p className="text-gray-500 font-semibold tracking-[0.2em] text-[12px] uppercase">
                  About RF cameras
                </p>
              </div>
            </div>
            
            <h2 className="text-4xl lg:text-[42px] font-extrabold text-[#2D3436] leading-[1.2] text-center w-full mb-8" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Built for Creators, <br />
              <span className="text-gray-700" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Designed for Perfection</span>
            </h2>

            
            
            <p className="text-[16px] text-gray-600 leading-relaxed text-left opacity-90">
            Your lens to the world of professional photography. We specialize in the sale and resale of top-tier camera equipment, from legendary DSLRs to the latest mirrorless marvels. Our mission is to make high-performance gear accessible to every creator. Explore a collection where quality meets affordability, and every camera comes with a guarantee of perfection.            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
} 