"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// 
const serviceImages = [
  { id: 1, src: "https://media.raihsuite.com/RS0009/web/home/wildlife.png", alt: "Camera Warranty" },
  { id: 2, src: "https://media.raihsuite.com/RS0009/web/home/wedding.png  ", alt: "45+ Quality Checkpoints" },
  { id: 3, src: "https://media.raihsuite.com/RS0009/web/home/add-shoot.png  ", alt: "Genuine Products" },
  { id: 4, src: "https://media.raihsuite.com/RS0009/web/home/PRE-OWNED.jpeg  ", alt: "Up to 90% Off" },
  { id: 5, src: "https://media.raihsuite.com/RS0009/web/home/PREMIUM.jpeg  ", alt: "Full Kit Included" },
  { id: 6, src: "https://media.raihsuite.com/RS0009/web/home/SHOP-WARRANTY.jpeg  ", alt: "In-Store Warranty" },
  {id:7, src:"https://media.raihsuite.com/RS0009/web/home/lens-image.png  ", alt:"Quality Checks"},
  {id:8, src:"https://media.raihsuite.com/RS0009/web/home/Camera-exchange.png  ", alt:"Quality Checks"},
  {id:9, src:"https://media.raihsuite.com/RS0009/web/home/Sell your camera for cash now.png  ", alt:"Quality Checks"},
];

export default function ServicesSection() {
  return (
    <section id="Services" className="py-16 bg-[#f8f8f8]">
      <div className="text-center mb-12">
  <h2 className="text-3xl md:text-5xl font-bold text-[#2A3641] mb-4 tracking-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
    Why Choose Our Camera Services
  </h2>
  <p className="text-gray-600 max-w-2xl mx-auto text-lg">
    From trusted warranty and quality checks to premium gear and unbeatable offers — everything you need for photography, all in one place.
  </p>
</div>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceImages.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 bg-white"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                priority={index < 3}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}