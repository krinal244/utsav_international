"use client";

import React from "react";
import { motion } from "framer-motion";
import { Ms_Madi } from "next/font/google";

const msMadi = Ms_Madi({ weight: "400", subsets: ["latin"] });

export default function AboutPage() {
  return (
    <section className="w-full bg-[#f0f5e0] min-h-screen py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className={`${msMadi.className} text-4xl md:text-6xl text-green-900 text-center mb-10`}
        >
          Our Story
        </motion.h1>

        {/* ABOUT US SECTION */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left side text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-8xl font-extrabold text-green-900 leading-none mb-6">
              ABOUT <br /> US
            </h2>
            <p className="text-gray-700 text-base md:text-lg mb-3">
              Dedicated to quality, freshness, and sustainability in every
              harvest.
            </p>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              We specialize in delivering premium-grade vegetables sourced
              directly from trusted farms. From crisp onions to juicy tomatoes,
              every product reflects our promise of freshness, purity, and care.
              Our commitment to organic and residue-free produce ensures healthy
              living for our customers worldwide.
            </p>
          </motion.div>

          {/* Right side images */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src="/about-main.jpg"
              alt="About Farm"
              className="rounded-3xl shadow-lg w-full h-64 md:h-80 object-cover"
            />
            <img
              src="/about-side.jpg"
              alt="Our Work"
              className="rounded-3xl shadow-lg w-full h-64 md:h-80 object-cover mt-6 md:mt-12"
            />
          </motion.div>
        </div>

        {/* PHILOSOPHY SECTION */}
        <div className="mt-16 md:mt-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src="/philosophy.jpg"
              alt="Philosophy"
              className="rounded-3xl shadow-lg w-full h-72 md:h-96 object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-green-900">
              Our Philosophy
            </h3>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed">
              At <b>AgroFresh Exports</b>, we believe in cultivating relationships
              as strong as our roots. Our mission is to provide farm-fresh
              vegetables and natural produce with unmatched quality and taste.
              Every product is nurtured with sustainable practices, from seed to
              shipment.
            </p>
          </motion.div>
        </div>

    
      </div>
    </section>
  );
}
