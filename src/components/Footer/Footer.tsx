'use client';

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiInstagram, FiFacebook, FiYoutube } from "react-icons/fi";

export default function PremiumFooter() {
  return (
    <footer className="bg-[#2A3641] pt-20 pb-10 text-white relative z-10 w-full overflow-hidden border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-20">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6 lg:col-span-1">
            <div className="flex items-center">
              <Image
                src="https://media.raihsuite.com/RS0009/web/home/LOGO%20RF.png"
                alt="RF Logo"
                width={70}
                height={70}
                className="opacity-80"
                priority
              />
            </div>
            <p className="text-white text-sm leading-relaxed max-w-xs">
            Your gateway to professional photography. We buy and sell top-tier cameras—from legendary DSLRs to the latests mirrorles gear—making high-performance equipment accessible to every creator.            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-lg font-bold mb-6 tracking-wide text-white">
              Explore
            </h4>
            <ul className="space-y-4">
              <li>
                <Link href="/" className=" transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#Categories" className=" transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/#RentalProcess" className=" transition-colors">
                  Rentals
                </Link>
              </li>
              <li>
                <Link href="/cameras" className=" transition-colors">
                  Cameras
                </Link>
              </li>
              <li>
                <Link href="/contact" className=" transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-bold mb-6 tracking-wide text-white">
              Company
            </h4>
            <ul className="space-y-4">
              <li>
                <Link href="#about" className=" transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#careers" className=" transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#terms" className=" transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="#privacy" className=" transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 tracking-wide text-white">
              Contact
            </h4>
            <ul className="space-y-4">
            <li>
  Near Presentation School <br/>
  Bypass Road <br/>
  Perinthalmanna <br/>
  Malappuram, Kerala <br/>
  PIN: 679322
</li>
<li>
                <a
                  href="tel:+919846967547"
                  className=" transition-colors"
                >
                  +91 9846967547
                </a>
              </li>
              <li>
                <a
                  href="mailto:rfcameras7@gmail.com"
                  className=" transition-colors"
                >
                  rfcameras7@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-400 text-sm">
  © {new Date().getFullYear()} RF Cameras. All rights reserved. Developed by{" "}
  <Link
    href="https://raihsoft.com"
    target="_blank"
    className="text-white font-medium hover:text-blue-400 transition duration-300"
  >
    Raihsoft
  </Link>
</p>

          {/* Social Icons */}
          <div className="flex items-center space-x-6">
            <a
              href="https://www.instagram.com/rf_cameras?igsh=cDl6dWV5c2hwYXc5"
              target="_blank"
              rel="noopener noreferrer"
              className=" transition-all hover:scale-110"
            >
              <FiInstagram className="w-5 h-5" />
            </a>


            <a
              href="https://www.facebook.com/share/1FfmRvVbVa/"
              target="_blank"
              rel="noopener noreferrer"
              className=" transition-all hover:scale-110"
            >
              <FiFacebook className="w-5 h-5" />
            </a>

              <a
              href="https://youtube.com/@rfcameras?si=mqzLNssGpohjirlv"
              target="_blank"
              rel="noopener noreferrer"
              className=" transition-all hover:scale-110"
              >
              <FiYoutube className="w-5 h-5" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}