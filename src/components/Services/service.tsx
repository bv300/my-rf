"use client";

import { motion } from "framer-motion";
import { FiDollarSign, FiRefreshCw, FiCheckCircle, FiCamera, FiArrowRight } from "react-icons/fi";

const services = [
  {
    icon: <FiDollarSign className="w-8 h-8 text-primary-600" />,
    title: "Sell Your Camera",
    desc: "Get the best price for your used DSLR, mirrorless, or lenses instantly.",
  },
  {
    icon: <FiRefreshCw className="w-8 h-8 text-primary-600" />,
    title: "Exchange Camera",
    desc: "Upgrade your gear by exchanging your old camera for a new one easily.",
  },
  {
    icon: <FiCheckCircle className="w-8 h-8 text-primary-600" />,
    title: "Verified Pricing",
    desc: "Transparent pricing with expert evaluation to ensure maximum value.",
  },
  {
    icon: <FiCamera className="w-8 h-8 text-primary-600" />,
    title: "All Camera Types",
    desc: "We accept DSLR, mirrorless cameras, lenses, and accessories from all brands.",
  },
];

export default function ServiceSection() {
  return (
    <section id="Service" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <p className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">
                Sell & Upgrade Your Camera
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                Sell or Exchange <br />
                <span className="text-gradient">Your Camera</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                Turn your old camera into instant cash or upgrade to the latest models.
                We provide trusted evaluation, best market price, and a smooth hassle-free process.
              </p>
            </div>

            <button className="group flex items-center justify-center gap-2 bg-gray-900 hover:bg-primary-600 text-white px-8 py-3.5 rounded-full font-medium transition-all shadow-md hover:-translate-y-1 hover:shadow-primary-500/30">
              Get a Quote
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Right Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_20px_40px_rgb(37,99,235,0.08)] hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary-100 transition-all">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}