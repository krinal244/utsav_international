"use client";

import React from "react";
import { motion } from "framer-motion";
import { Ms_Madi } from "next/font/google";
import { Quote } from "lucide-react";

const msMadi = Ms_Madi({ weight: "400", subsets: ["latin"] });

export default function TestimonialsPage() {
  const testimonials = [
    {
      quote:
        "Their export quality and timely delivery have helped us grow our business globally. Always fresh, always reliable.",
      name: "Aarav Mehta",
      role: "Import Manager, GreenFields Pvt Ltd",
      color: "bg-green-200",
    },
    {
      quote:
        "Working with them has been a pleasure. Their logistics and packaging are top-notch, ensuring perfect condition every time.",
      name: "Sophia Tan",
      role: "Procurement Head, Asia Foods",
      color: "bg-white",
    },
    {
      quote:
        "We’ve been importing their products for two years now — unbeatable quality and excellent customer service.",
      name: "Ahmed Khan",
      role: "CEO, FreshMart Global",
      color: "bg-green-50",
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
          Testimonials
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-[2rem] overflow-hidden shadow-xl">
              <img
                src="/testimonials.jpg"
                alt="Testimonials Background"
                className="w-full h-[420px] md:h-[520px] object-cover"
              />
            </div>
            <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-b from-black/10 to-black/40 rounded-[2rem]" />
            <div className="absolute top-6 left-6 text-white">
              <h2 className="text-3xl md:text-4xl font-semibold mb-2">
                Hear From Our <br /> Satisfied Clients 💚
              </h2>
              <p className="text-lg mt-2">10.9K+ Happy Customers</p>
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className={`${t.color} rounded-2xl p-6 shadow-md hover:shadow-lg transition duration-300`}
              >
                <Quote className="text-green-700 w-6 h-6 mb-3" />
                <p className="text-gray-700 italic mb-4">“{t.quote}”</p>
                <div className="text-green-900 font-semibold">{t.name}</div>
                <div className="text-gray-500 text-sm">{t.role}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 bg-green-200 text-green-900 py-6 px-8 rounded-2xl text-center shadow-md"
        >
          <h3 className="text-2xl font-semibold mb-2">
            Are You The Next One? 🌱
          </h3>
          <button className="mt-2 px-6 py-2 bg-green-700 text-white rounded-xl font-medium hover:bg-green-800 transition">
            Join Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}
