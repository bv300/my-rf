"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import Link from "next/link";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Categories", href: "/#Categories" },
    { name: "Rentals", href: "/#RentalProcess" },
    { name: "Cameras", href: "/cameras" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* HEADER */}
      <header className="fixed top-6 left-0 right-0 flex justify-center z-50">
        <div className="w-[90%] max-w-6xl">
          <div
            className={`glass-dark px-6 py-2.5 rounded-full border border-white/10 shadow-2xl backdrop-blur-xl bg-brand-900/80 transition-all duration-300 ${isScrolled ? "py-2 scale-95" : ""
              }`}
          >
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex-shrink-0 cursor-pointer">
                <Image
                  src="https://media.raihsuite.com/RS0009/web/home/LOGO%20RF.png"
                  alt="RF Logo"
                  width={65}
                  height={65}
                  priority
                  className="brightness-0 invert opacity-90"
                />
              </div>

              {/* Desktop Nav */}
              <nav className="hidden md:flex flex-1 justify-center space-x-8">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="relative text-[13px] font-semibold text-gray-300 hover:text-white transition group px-2 py-1"
                  >
                    {link.name}
                    <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-accent-light transition-all duration-300 group-hover:w-full"></span>
                  </a>
                ))}
              </nav>

              {/* CTA & Mobile Toggle */}
              <div className="flex items-center space-x-3">
                <Link href="/contact">
                  <button className="hidden md:block bg-white text-brand-900 hover:bg-gray-100 px-5 py-2 rounded-full text-xs font-bold shadow-md transition hover:-translate-y-0.5">
                    Contact Now
                  </button>
                </Link>

                <button
                  className="md:hidden p-2 text-xl text-white"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <FiX /> : <FiMenu />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed top-24 left-0 right-0 mx-auto w-[90%] max-w-md bg-brand-900/95 backdrop-blur-2xl rounded-3xl p-8 flex flex-col items-center space-y-6 z-40 border border-white/10 shadow-2xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xl font-bold text-gray-200 hover:text-white transition"
              >
                {link.name}
              </a>
            ))}

            <button className="w-full bg-white text-brand-900 px-8 py-3 rounded-full font-bold text-lg shadow-xl">
              Rent Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}