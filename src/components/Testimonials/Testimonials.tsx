"use client";

import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Ashil Niju",
    image: "https://media.raihsuite.com/RS0009/profile.jpeg",
    text: "I bought a camera from rf cameras through online,100% trustable,and good service.",
    rating: 5,
  },
  {
    id: 2,
    name: "UNNIKRISHNAN ",
    image: "https://media.raihsuite.com/RS0009/profile.jpeg",
    text: "Am bought a 5d m4 one month ago. They give maximum offer they can. Very good and responsible staff Highly recommended.",
    rating: 5,
  },
  {
    id: 3,
    name: "Dilip Kumar",
    image: "https://media.raihsuite.com/RS0009/profile.jpeg",
    text: "Very good response over whatsapp, prompt delivery of Nkon body with lens as promised, will like to do business again..",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section
      id="Testimonials"
      className="py-24 bg-[#FAFAFA] relative border-t border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-brand-700 font-semibold tracking-wider uppercase text-sm mb-3">
            Real Reviews
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          What Our Customers Say
          </h2>
        </motion.div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass p-8 relative flex flex-col hover:border-gray-300 transition-colors"
            >
              {/* STARS */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar
                    key={i}
                    className="text-yellow-500 fill-yellow-500 w-4 h-4"
                  />
                ))}
              </div>

              {/* TEXT */}
              <p className="text-gray-600 mb-8 leading-relaxed italic flex-grow">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* USER */}
              <div className="flex items-center gap-4 mt-auto">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gray-200">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    sizes="48px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div>
                  <h4 className="text-gray-900 font-bold text-sm">
                    {testimonial.name}
                  </h4>
                
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}