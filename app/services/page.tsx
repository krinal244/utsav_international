"use client";

import React from "react";
import { motion } from "framer-motion";
import { Ms_Madi } from "next/font/google";

const msMadi = Ms_Madi({ weight: "400", subsets: ["latin"] });

export default function ServicesPage() {
  return (
    <section className="w-full bg-[#f0f5e0] min-h-screen py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className={`${msMadi.className} text-4xl md:text-6xl text-green-900 text-center mb-12`}
        >
          Logistics & Export Services
        </motion.h1>

        {/* HERO SECTION */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <img
              src="/hero.jpg"
              alt="Logistics"
              className="w-full h-72 md:h-96 object-cover rounded-3xl shadow-lg"
            />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
              We are Considered the Best in Business.
            </h2>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4">
              With years of expertise in agricultural exports, we ensure that
              every shipment — from fresh produce to packaged goods — reaches
              global destinations with freshness intact. Our professional
              logistics team guarantees timely delivery with world-class
              packaging standards.
            </p>

            {/* Rating */}
            <div className="flex items-center gap-3 text-yellow-600 font-semibold text-lg">
              <span>⭐ 4.9</span>
              <span className="text-gray-500 text-sm">(350+ Reviews)</span>
            </div>
          </motion.div>
        </div>

        {/* SERVICES SECTION */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-bold text-center text-green-900 mb-10"
        >
          Logistic & Transport Services
        </motion.h3>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {[
            {
              title: "Shipping Services",
              desc: "Reliable sea freight solutions for bulk agricultural exports worldwide.",
              img: "/ship.jpg",
              num: "01",
            },
            {
              title: "Air Freight Services",
              desc: "Fast and secure air transport for perishable and urgent deliveries.",
              img: "/air.jpg",
              num: "02",
            },
            {
              title: "Ground Transport",
              desc: "Efficient inland logistics ensuring smooth cargo flow from farms to ports.",
              img: "/truck.jpg",
              num: "03",
            },
          ].map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="relative bg-green-800/90 text-white rounded-3xl overflow-hidden p-6 shadow-lg group"
            >
              <img
                src={service.img}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity"
              />
              <div className="relative z-10">
                <h4 className="text-xl font-semibold mb-2">
                  {service.title}
                </h4>
                <p className="text-sm text-gray-100 mb-4">{service.desc}</p>
                <button className="text-sm font-medium underline hover:text-yellow-300 transition-colors">
                  More Details
                </button>
              </div>
              <div className="absolute bottom-4 right-4 text-3xl font-bold text-yellow-400 opacity-80">
                {service.num}
              </div>
            </motion.div>
          ))}
        </div>

        {/* STATS SECTION */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { num: "25+", label: "Years Experience" },
            { num: "100%", label: "Customer Satisfaction" },
            { num: "50k+", label: "Tons Transported" },
            { num: "125", label: "Countries Served" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-sm py-6"
            >
              <h4 className="text-2xl md:text-3xl font-bold text-green-900">
                {stat.num}
              </h4>
              <p className="text-sm md:text-base text-gray-600 mt-2">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
