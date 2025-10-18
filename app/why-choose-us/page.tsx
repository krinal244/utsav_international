"use client";

import React from "react";
import { motion } from "framer-motion";
import { Ms_Madi } from "next/font/google";
import { Leaf, Package, Truck, Globe } from "lucide-react";
import { section } from "framer-motion/m";

const msMadi = Ms_Madi({ weight: "400", subsets: ["latin"] });

export default function WhyChooseUsPage() {
  const features = [
    {
      icon: <Leaf className="text-green-600 w-8 h-8" />,
      title: "Fresh & Organic",
      desc: "We ensure all produce is harvested fresh and organically grown without harmful chemicals.",
      bg: "bg-green-100",
    },
    {
      icon: <Package className="text-yellow-600 w-8 h-8" />,
      title: "Safe Packaging",
      desc: "Each shipment is carefully packed to preserve freshness and prevent any damage during transit.",
      bg: "bg-yellow-100",
    },
    {
      icon: <Truck className="text-orange-600 w-8 h-8" />,
      title: "Reliable Delivery",
      desc: "With our global logistics partners, we ensure on-time and temperature-controlled deliveries.",
      bg: "bg-orange-100",
    },
    {
      icon: <Globe className="text-blue-600 w-8 h-8" />,
      title: "Global Reach",
      desc: "Serving clients across continents, we export to over 120 countries with trusted partnerships.",
      bg: "bg-blue-100",
    },
  ];

  return (
    <section className="w-full bg-[#f5f9ef] py-12 md:py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className={`${msMadi.className} text-4xl md:text-6xl text-green-900 text-center mb-12`}
        >
          Why Choose Us
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT SIDE - FEATURES */}
          <div className="flex flex-col gap-6">
            {features.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className={`${item.bg} rounded-2xl shadow-sm p-6 flex gap-4 items-start hover:scale-[1.02] transition-transform duration-300`}
              >
                <div className="p-3 bg-white rounded-xl shadow-md">{item.icon}</div>
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-green-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* RIGHT SIDE - IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-[2rem] overflow-hidden shadow-xl">
              <img
                src="/why.avif"
                alt="Why Choose Us"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
            </div>
            <div className="absolute inset-0 border-4 border-green-200 rounded-[2rem] translate-x-3 translate-y-3 -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
    