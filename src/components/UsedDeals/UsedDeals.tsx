"use client";

import { motion } from "framer-motion";
import { FiTag, FiShoppingCart } from "react-icons/fi";
import Image from "next/image";

const usedDeals = [
  {
    id: 1,
    name: "Sony A7S III (Body Only)",
    condition: "Like New",
    price: "$2,899",
    originalPrice: "$3,498",
    image: "https://images.unsplash.com/photo-1519183071298-a2962eadef6d?auto=format&fit=crop&q=80",
    badge: "Best Deal",
  },
  {
    id: 2,
    name: "Canon EF 24-70mm f/2.8L II",
    condition: "Excellent",
    price: "$1,250",
    originalPrice: "$1,899",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80",
    badge: "Limited Stock",
  },
  {
    id: 3,
    name: "Fujifilm X-T4 (Body)",
    condition: "Good",
    price: "$1,099",
    originalPrice: "$1,699",
    image: "https://images.unsplash.com/photo-1495427513693-3f8c2f6d6d2d?auto=format&fit=crop&q=80",
    badge: "",
  },
];

export default function UsedDeals() {
  return (
    <section id="UsedDeals" className="py-24 bg-[#FAFAFA] relative border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-brand-700 font-semibold tracking-wider uppercase text-sm mb-2 flex items-center gap-2">
              <FiTag /> Verified Used Gear
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Used Camera Deals
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <button className="bg-brand-700 hover:bg-brand-800 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-md transition-all hover:-translate-y-0.5">
              Shop All Used
            </button>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {usedDeals.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass p-6 group hover:-translate-y-2 hover:border-gray-300 transition-all duration-500 relative shadow-sm hover:shadow-lg"
            >
              {deal.badge && (
                <div className="absolute top-4 left-4 z-10 bg-red-600 font-bold tracking-wider text-[10px] uppercase text-white px-3 py-1.5 rounded-sm shadow-md">
                  {deal.badge}
                </div>
              )}
              
              <div className="relative h-56 w-full rounded-xl overflow-hidden bg-gray-100 mb-6 border border-gray-200">
                <Image
                  src={deal.image}
                  alt={deal.name}
                  fill
                  style={{ objectFit: 'cover' }}
                  className="group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
              </div>

              <div className="mb-4 flex items-center gap-2">
                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded border border-gray-200 shadow-inner">
                  Condition: {deal.condition}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{deal.name}</h3>
              
              <div className="flex items-center justify-between mt-6">
                <div>
                  <span className="text-2xl font-black text-gray-900 block">{deal.price}</span>
                  <span className="text-sm font-medium text-gray-500 line-through">{deal.originalPrice}</span>
                </div>
                <button className="w-12 h-12 rounded-full bg-brand-700 hover:bg-brand-600 text-white flex items-center justify-center transition-colors shadow-md hover:scale-105">
                  <FiShoppingCart className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
