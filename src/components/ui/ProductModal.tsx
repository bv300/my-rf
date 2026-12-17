"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import Image from "next/image";

interface Product {
  id: number;
  name: string;
  alternateImage?: string;
  image: string;
}

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

export default function ProductModal({ isOpen, onClose, product }: ProductModalProps) {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 md:p-8 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-3 bg-black/5 hover:bg-black/10 transition-colors rounded-full text-gray-800"
            >
              <FiX className="w-5 h-5" />
            </button>

            {/* Image Area */}
            <div className="relative w-full md:w-3/5 aspect-square md:aspect-auto md:h-[600px] bg-gray-50 flex-shrink-0">
              <Image
                src={product.alternateImage || product.image}
                alt={`${product.name} detailed view`}
                fill
                style={{ objectFit: "contain" }}
                className="p-8"
              />
            </div>

            {/* Info Area */}
            <div className="w-full md:w-2/5 p-8 flex flex-col justify-center bg-white border-l border-gray-100">
              <h3 className="text-sm font-bold text-brand-700 tracking-widest uppercase mb-2">Detailed View</h3>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 leading-tight">
                {product.name}
              </h2>
              <p className="text-gray-500 leading-relaxed max-w-sm mb-8">
                Explore the intricacies of this gear with our high-resolution detailed view. We ensure every piece of equipment is meticulously maintained.
              </p>
              
              <button
                onClick={onClose}
                className="w-full bg-brand-900 text-white py-4 rounded-2xl font-bold uppercase tracking-wider shadow-lg shadow-brand-900/20 hover:-translate-y-1 hover:shadow-xl transition-all"
              >
                Close Viewer
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
