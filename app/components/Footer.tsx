"use client";
import React from "react";
import { Mail, Facebook, Twitter, Instagram, Linkedin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative text-[#EDF4E1] overflow-hidden">
      {/* 🌿 Wavy Top Edge */}
      <div className="absolute top-0 left-0 right-0">
        <svg
          className="w-full h-16 md:h-24"
          viewBox="0 0 1440 320"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="url(#greenWave)"
            fillOpacity="1"
            d="M0,160L60,165.3C120,171,240,181,360,176C480,171,600,149,720,160C840,171,960,213,1080,234.7C1200,256,1320,256,1380,256L1440,256L1440,320L0,320Z"
          ></path>
          <defs>
            <linearGradient id="greenWave" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#94AC63" />
              <stop offset="100%" stopColor="#1F260E" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 🌾 Footer Background */}
      <div className="bg-gradient-to-r from-[#94AC63] to-[#1F260E] pt-20 pb-10 px-6 relative z-10 rounded-t-[3rem]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div>
            <h2 className="text-2xl font-bold text-[#EDF4E1] mb-4">Organic Style</h2>
            <p className="text-sm text-[#C1D0A7] leading-relaxed">
              Bringing nature closer to your digital experience. Stay updated with
              our latest eco-designs, healthy trends, and mindful innovations.
            </p>
          </div>

          {/* Office Info */}
          <div>
            <h3 className="text-lg font-semibold text-[#EDF4E1] mb-3 border-b border-[#C1D0A7] w-fit">
              Office
            </h3>
            <p className="text-sm text-[#C1D0A7] mb-2">
              Green Valley Road, Whitefield, Bangalore<br />
              Karnataka, 560066, India
            </p>
            <p className="text-sm text-[#C1D0A7]">hello@organicstyle.com</p>
            <p className="text-sm text-[#C1D0A7] mt-1 flex items-center gap-2">
              <Phone className="w-4 h-4" /> +91 0123 456 789
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-[#EDF4E1] mb-3 border-b border-[#C1D0A7] w-fit">
              Links
            </h3>
            <ul className="space-y-2 text-sm text-[#C1D0A7]">
              {["Home", "Products", "About", "Blog", "Contact"].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-[#EDF4E1] transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-[#EDF4E1] mb-3 border-b border-[#C1D0A7] w-fit">
              Newsletter
            </h3>
            <form className="flex items-center border-b border-[#C1D0A7] pb-2">
              <Mail className="w-4 h-4 text-[#C1D0A7] mr-2" />
              <input
                type="email"
                placeholder="Enter your email id"
                className="bg-transparent w-full text-sm outline-none text-[#EDF4E1] placeholder-[#C1D0A7]"
              />
            </form>

            {/* Social Icons */}
            <div className="flex space-x-4 mt-5">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-[#566B3D] hover:bg-[#94AC63] transition"
                >
                  <Icon className="w-4 h-4 text-[#EDF4E1]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="border-t border-[#C1D0A7]/50 mt-12 pt-6 text-center text-sm text-[#C1D0A7]">
          © {new Date().getFullYear()} Organic Style — All Rights Reserved
        </div>
      </div>
    </footer>
  );
}
