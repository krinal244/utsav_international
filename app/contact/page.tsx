"use client";

import React from "react";
import { motion } from "framer-motion";
import { Ms_Madi } from "next/font/google";
import { Upload, Send } from "lucide-react";

const msMadi = Ms_Madi({ weight: "400", subsets: ["latin"] });

export default function ContactPage() {
  return (
    <section className="min-h-screen bg-[#f5f9ef] flex flex-col justify-center items-center py-16">
      <div className="max-w-7xl w-full px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 flex flex-col items-center text-center md:text-left"
        >
          <h1
            className={`${msMadi.className} text-5xl md:text-6xl text-green-900 mb-4`}
          >
            Contact Us
          </h1>
          <p className="text-gray-600 text-lg mb-8">
            Have a project in mind? Let’s collaborate and make something great
            together.
          </p>

          <div className="w-full bg-white p-6 rounded-2xl shadow-md mt-4">
            <h3 className="text-lg font-semibold text-green-900 mb-2">
              Our Address
            </h3>
            <p className="text-gray-600 mb-4">
              1234 Greenway Boulevard,
              <br /> EcoCity, 90210
            </p>

            <h3 className="text-lg font-semibold text-green-900 mb-2">
              Contact Info
            </h3>
            <p className="text-gray-600">hello@greenexports.com</p>
            <p className="text-gray-600">(+91) 98765 43210</p>

            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="text-green-800 hover:text-green-600 transition"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="#"
                className="text-green-800 hover:text-green-600 transition"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                href="#"
                className="text-green-800 hover:text-green-600 transition"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="#"
                className="text-green-800 hover:text-green-600 transition"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.form
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 bg-[#0f2d0c] text-white p-8 rounded-3xl shadow-xl"
        >
          <h2 className="text-2xl font-semibold mb-6 text-white">
            What can we do for you?
          </h2>

          <div className="grid grid-cols-2 gap-3 mb-8">
            {["App Design", "Web Design", "Development", "Other"].map(
              (item) => (
                <button
                  key={item}
                  type="button"
                  className="border border-gray-400 hover:border-green-400 rounded-lg px-3 py-2 text-sm hover:bg-green-700 transition"
                >
                  {item}
                </button>
              )
            )}
          </div>

          <div className="space-y-5">
            <input
              type="text"
              placeholder="Name"
              className="w-full bg-transparent border-b border-gray-500 focus:border-green-400 outline-none py-2 placeholder-gray-400"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-transparent border-b border-gray-500 focus:border-green-400 outline-none py-2 placeholder-gray-400"
            />
            <input
              type="tel"
              placeholder="Phone"
              className="w-full bg-transparent border-b border-gray-500 focus:border-green-400 outline-none py-2 placeholder-gray-400"
            />
            <textarea
              placeholder="Project Details"
              rows={3}
              className="w-full bg-transparent border-b border-gray-500 focus:border-green-400 outline-none py-2 placeholder-gray-400"
            ></textarea>

            <div className="flex items-center justify-between mt-4">
              <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer hover:text-green-400 transition">
                <Upload className="w-4 h-4" /> Upload File
                <input type="file" className="hidden" />
              </label>

              <button
                type="submit"
                className="flex items-center gap-2 bg-white text-green-900 font-semibold px-6 py-2.5 rounded-xl hover:bg-green-100 transition"
              >
                Send Message <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
