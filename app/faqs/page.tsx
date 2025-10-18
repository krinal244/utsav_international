"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Ms_Madi } from "next/font/google";
import { ChevronDown, ChevronUp, MessageCircle } from "lucide-react";

const msMadi = Ms_Madi({ weight: "400", subsets: ["latin"] });

export default function FaqsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What products do you offer?",
      answer:
        "We specialize in premium-quality agricultural exports — including fresh produce, grains, and natural products sourced directly from trusted farms.",
    },
    {
      question: "Do you provide international shipping?",
      answer:
        "Yes! We export globally with efficient logistics and temperature-controlled packaging to ensure freshness at every destination.",
    },
    {
      question: "How can I place a bulk order?",
      answer:
        "You can reach out via our contact page or email us directly. Our sales team will provide quotations and handle your entire order process smoothly.",
    },
    {
      question: "What makes your products unique?",
      answer:
        "Our focus on ethical sourcing, quality control, and freshness sets us apart — ensuring every shipment meets global export standards.",
    },
    {
      question: "Do you offer custom packaging and labeling?",
      answer:
        "Absolutely! We offer tailored branding and packaging options to suit your market and retail requirements.",
    },
  ];

  return (
    <section className="min-h-screen bg-[#f5f9ef] py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className={`${msMadi.className} text-4xl md:text-6xl text-green-900 text-center mb-12`}
        >
          Frequently Asked Questions
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-10">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-2xl md:text-3xl font-semibold text-green-900 mb-4">
              Still need help? 💬
            </h2>
            <p className="text-gray-600 mb-6">
              Can’t find what you’re looking for?  
              Reach out to our support team anytime — we’re happy to help!
            </p>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-green-700 text-white rounded-xl hover:bg-green-800 transition font-medium w-fit">
              <MessageCircle className="w-5 h-5" /> Chat With Us
            </button>
          </motion.div>

          {/* RIGHT - FAQs */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white shadow-lg rounded-2xl p-6 md:p-8"
          >
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`border-b border-gray-200 py-4 ${
                  index === openIndex ? "bg-green-50 rounded-xl px-3" : ""
                }`}
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="flex justify-between items-center w-full text-left"
                >
                  <span className="font-semibold text-green-900 text-lg">
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <ChevronUp className="text-green-700" />
                  ) : (
                    <ChevronDown className="text-gray-600" />
                  )}
                </button>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2 text-gray-700"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
