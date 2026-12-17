"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FiStar, FiEye } from "react-icons/fi";
import { useState } from "react";
// import ImageZoom from "@/components/ui/ImageZoom";
import ProductModal from "@/components/ui/ProductModal";

const categories = ["All", "Mirrorless", "Cine Lenses", "Accessories"];

const featuredCameras = [
  {
    id: 1,
    name: "Sony FX3 Cinema Line",
    category: "Mirrorless",
    desc: "Full-frame cinema camera",
    dailyRate: "$149",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1519183071298-a2962eadef6d?auto=format&fit=crop&q=80",
    alternateImage: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80",
    tags: ["4K 120p", "Full-Frame"],
  },
  {
    id: 2,
    name: "Canon EOS R5",
    category: "Mirrorless",
    desc: "8K mirrorless performance",
    dailyRate: "$120",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80",
    alternateImage: "https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?auto=format&fit=crop&q=80",
    tags: ["8K Video", "45MP"],
  },
  {
    id: 3,
    name: "RED Komodo 6K",
    category: "Cine Lenses",
    desc: "Compact cinema powerhouse",
    dailyRate: "$250",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1495427513693-3f8c2f6d6d2d?auto=format&fit=crop&q=80",
    alternateImage: "https://images.unsplash.com/photo-1542382103-605fb3c2a3e5?auto=format&fit=crop&q=80",
    tags: ["6K Global Shutter", "RAW"],
  },
  {
    id: 4,
    name: "Arri Alexa Mini",
    category: "Cine Lenses",
    desc: "Industry standard cinema camera",
    dailyRate: "$450",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1492691523569-7379e40b4931?auto=format&fit=crop&q=80",
    alternateImage: "https://images.unsplash.com/photo-1505672678657-cc7037095e60?auto=format&fit=crop&q=80",
    tags: ["ProRes", "ARRIRAW"],
  },
];

export default function FeaturedCameras() {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<typeof featuredCameras[0] | null>(null);

  const filteredItems = activeTab === "All" 
    ? featuredCameras 
    : featuredCameras.filter(c => c.category === activeTab);

  const handleProductClick = (product: typeof featuredCameras[0]) => {
    setSelectedProduct(product);
  };

  return (
    <section id="Featured" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-brand-700 font-semibold tracking-wider uppercase text-sm mb-2">
              Premium Gear
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Professional Vault
            </h2>
          </motion.div>
          
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 p-1 bg-gray-100 rounded-full">
            {categories.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${
                  activeTab === tab 
                    ? "bg-white text-brand-900 shadow-sm" 
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((camera) => (
              <motion.div
                key={camera.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="bg-white border border-gray-100 shadow-sm rounded-3xl overflow-hidden group hover:border-gray-200 transition-all duration-500 hover:shadow-2xl flex flex-col"
              >
                {/* Image Box */}
                <div className="relative h-72 w-full overflow-hidden bg-gray-50">
                  {/* <ImageZoom
                    src={camera.image}
                    alt={camera.name}
                    zoomScale={2.5}
                    lensSize={140}
                  /> */}
                  
                  {/* Quick View Overlay (triggers modal) */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4 pointer-events-none"
                  >
                    <button 
                      onClick={() => handleProductClick(camera)}
                      className="bg-white/90 backdrop-blur-md text-brand-900 p-4 rounded-full shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 pointer-events-auto hover:scale-110"
                    >
                      <FiEye className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Tags */}
                  <div className="absolute top-4 left-4 flex gap-2 pointer-events-none">
                    {camera.tags.map(tag => (
                      <span key={tag} className="glass-light px-3 py-1 rounded-full text-[10px] font-bold text-gray-800 backdrop-blur-md uppercase tracking-wide bg-white/70">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-black text-gray-900 group-hover:text-brand-700 transition-colors">
                      {camera.name}
                    </h3>
                    <div className="flex items-center gap-1 text-sm font-semibold text-gray-600">
                      <FiStar className="text-yellow-500 fill-yellow-500" /> {camera.rating}
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm mb-8 leading-relaxed flex-grow">
                    {camera.desc}
                  </p>
                  <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Daily Price</p>
                      <p className="text-2xl font-black text-gray-900">{camera.dailyRate}</p>
                    </div>
                    <button className="bg-brand-900 hover:bg-brand-700 text-white px-8 py-3 rounded-2xl text-xs font-black transition-all shadow-lg hover:-translate-y-1">
                      RENT NOW
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400 font-bold">No gear found in this category yet.</p>
          </div>
        )}
      </div>

      <ProductModal
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        product={selectedProduct}
      />
    </section>
  );
}