"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ms_Madi } from "next/font/google";

const msMadi = Ms_Madi({ weight: "400", subsets: ["latin"] });

type Product = {
  id: number;
  name: string;
  emoji?: string;
  img: string;
  short: string;
  specs: { label: string; value: string }[];
  long: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Tomato",
    emoji: "🍅",
    img: "/tomato.jpg",
    short: "Fresh round & cherry tomatoes",
    specs: [
      { label: "Grade A", value: "60–80 mm (premium, retail)" },
      { label: "Grade B", value: "45–60 mm (mid-range)" },
      { label: "Shelf Life", value: "7–10 days" },
      { label: "Packing capacity", value: "10–15 MT / 40’ reefer" },
    ],
    long: `Variety: Fresh round & cherry tomatoes

Grade A: 60–80 mm (premium, retail fresh market).
Grade B: 45–60 mm (mid-range, bulk).
Processing Grade: Smaller sizes, used for paste/purée

Residue-Free / Organic Certification

Packaging:
Corrugated cartons (5–7 kg net).
Ventilation holes for air circulation
Labeling: Variety, grade, net weight, country of origin, packer details

Packing Capacity: 10–15 MT per 40’ Reefer Container
Delivery Terms: CIF/FOB as per customer requirements`,
  },
  {
    id: 2,
    name: "Onion",
    emoji: "🧅",
    img: "/onion.jpg",
    short: "Red onions & shallots — many sizes",
    specs: [
      { label: "Sizes", value: "45–90 mm (varies by type)" },
      { label: "Shelf Life", value: "30–45 days" },
      { label: "Packaging", value: "10–25 kg mesh bags" },
      { label: "Export capacity", value: "4–6 containers / month" },
    ],
    long: `Qualities:
Red Onions
Size: 45–70 mm (small/medium) & 70–90 mm (large)
Shelf Life: 30–45 days
Features: High pungency, widely used in cooking

Small Onions / Shallots:
Size: 20–40 mm
Features: Strong pungency, used in curries & traditional cuisines

Packaging: 10-25KG mesh Bags
Capacity: ~27 MT/ 40 ft reefer container
Export Capacity: 4-6 containers / month`,
  },
  {
    id: 3,
    name: "Sugar",
    emoji: "🍚",
    img: "/sugar.jpg",
    short: "Refined white & brown sugar grades",
    specs: [
      { label: "ICUMSA", value: "45 RBU (white) / 600–1200 (brown)" },
      { label: "Polarization", value: "99.80% min (white)" },
      { label: "Moisture", value: "≤ 0.15% (varies)" },
      { label: "Packaging", value: "50 kg PP bags / retail" },
    ],
    long: `ICUMSA Rating: 45 RBU Pure Sparkling White Refined Sugar
Polarization: 99.80% Min.
Moisture: 0.04% Max.
Granulation: Fine to medium, free-flowing crystals
Appearance: Sparkling white, odorless, human consumption grade
Sulphur Content: ≤ 20 ppm
Solubility: 100% dry & free-flowing
Packaging: 50kg PP bags with liner / 1-5kg packing for retail market

Brown Sugar (retains natural molasses) - ICUMSA 600–1200 RBU`,
  },
  {
    id: 4,
    name: "Sugarcane",
    emoji: "🌾",
    img: "/sugarcane.jpg",
    short: "Premium organic sugarcane — bundled",
    specs: [
      { label: "Grade A", value: "1.5 m length | 70–75% moisture" },
      { label: "Grade B", value: "1.2–1.4 m length | 70–75% moisture" },
      { label: "Packaging", value: "Expertly bundled" },
    ],
    long: `PREMIUM ORGANIC SUGARCANE - GRADE A
1.5m length | High Moisture (70-75%)
Packaging: Expertly Bundled

ORGANIC SUGARCANE - GRADE B
1.2m-1.4m Length | Naturally Fresh
Moisture Content: 70-75%
Packaging: Expertly Bundled`,
  },
  {
    id: 5,
    name: "Basmati Rice",
    emoji: "🍚",
    img: "/rice.jpg",
    short: "Extra-long aromatic basmati",
    specs: [
      { label: "Grain", value: "Extra-long, slender kernels" },
      { label: "Use", value: "Daily cooking, biryani, specialty" },
      { label: "Packaging", value: "25–50 kg PP/Jute bags" },
    ],
    long: `P R E M I U M BASMATI RICE
Grain Length: Extra-long, slender kernels
Aroma & Taste: Naturally aromatic, soft & fluffy texture after cooking
Packaging: Available in 25 / 50 kg PP/Jute Bags (custom packing on request)`,
  },
  {
    id: 6,
    name: "Potato",
    emoji: "🥔",
    img: "/potato.jpg",
    short: "Multiple varieties (chips, fresh market)",
    specs: [
      { label: "Varieties", value: "Chipsona / Lady Rosetta / Columba" },
      { label: "Grade A", value: "45–65 mm (premium)" },
      { label: "Shelf Life", value: "4–6 weeks (proper storage)" },
    ],
    long: `Varieties:
Chipsona — high dry matter 21–23% (chips)
Lady Rosetta — top choice for chips & crisps
Columba — medium dry matter, good for boiling/roasting

Grade A: 45–60 mm
Grade B: 30–45 mm
Shelf Life: 4-6 weeks`,
  },
];

export default function ProductsPage() {
  const [selected, setSelected] = useState<Product>(products[0]);

  return (
    <section className="w-full bg-[#f0f5e0] min-h-screen py-6 md:py-12">
      {/* Title */}
      <div className="max-w-7xl mx-auto px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className={`${msMadi.className} text-4xl md:text-6xl text-green-900 text-center mb-6`}
        >
          Our Products
        </motion.h1>

        {/* small screen horizontal scroller (moved here) */}
        <div className="lg:hidden overflow-x-auto pb-3 -mx-6 px-6">
          <div className="flex gap-3">
            {products.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelected(p)}
                className={`min-w-[150px] flex-shrink-0 flex items-center gap-3 p-3 rounded-xl transition-colors ${
                  p.id === selected.id
                    ? "bg-green-700/90 text-white"
                    : "bg-white/60 text-green-800"
                }`}
              >
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-10 h-10 rounded-md object-cover"
                />
                <div className="text-sm">
                  <div className="font-medium">{p.name}</div>
                  <div className="text-xs opacity-70">{p.emoji}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Layout */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 md:gap-8">
        {/* Sidebar */}
        <aside className="order-2 lg:order-1">
          <div className="hidden lg:block sticky top-24">
            <ul className="space-y-4">
              {products.map((p) => {
                const active = p.id === selected.id;
                return (
                  <li key={p.id}>
                    <button
                      onClick={() => setSelected(p)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors duration-200 focus:outline-none ${
                        active
                          ? "bg-green-700/90 text-white shadow-lg"
                          : "bg-white/60 text-green-800 hover:bg-green-100"
                      }`}
                      aria-pressed={active}
                    >
                      <img
                        src={p.img}
                        alt={p.name}
                        className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="text-left">
                        <div className="text-sm opacity-80">{p.emoji}</div>
                        <div className="font-medium">{p.name}</div>
                        <div className="text-xs text-gray-500">{p.short}</div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Right detail panel */}
        <main className="order-1 lg:order-2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.45 }}
              className="bg-white/60 rounded-2xl p-6 md:p-8 shadow-sm"
            >
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Left: big image */}
                <div className="lg:w-2/3">
                  <h2 className="text-2xl md:text-3xl font-semibold text-green-800 flex items-center gap-3 mb-4">
                    <span className="text-xl">{selected.emoji}</span>
                    {selected.name}
                  </h2>

                  <motion.img
                    src={selected.img}
                    alt={selected.name}
                    initial={{ scale: 0.98 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-[420px] md:h-[480px] object-cover rounded-xl border border-green-100 shadow-lg"
                  />
                </div>

                {/* Right: specs + overview */}
                <div className="lg:w-1/3 flex flex-col gap-4">
                  <div className="space-y-4">
                    {selected.specs.map((s) => (
                      <div
                        key={s.label}
                        className="bg-white rounded-xl p-4 shadow-sm border border-green-50"
                      >
                        <div className="text-sm text-gray-500">{s.label}</div>
                        <div className="text-lg font-medium text-green-800">
                          {s.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white rounded-xl p-4 shadow-sm border border-green-50 max-h-[180px] overflow-y-auto">
                    <h4 className="text-sm text-gray-500 mb-2">Overview</h4>
                    <div className="text-sm leading-relaxed text-gray-800 whitespace-pre-line">
                      {selected.long}
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
                <div className="text-sm text-gray-600">
                  Packing & export available — contact for rates & lead times.
                </div>
                <div className="flex gap-3">
                  <a
                    href="#contact"
                    className="inline-block px-4 py-2 rounded-md bg-green-800 text-white text-sm shadow"
                  >
                    Contact Sales
                  </a>
                  <a
                    href="#"
                    className="inline-block px-4 py-2 rounded-md border border-green-200 text-green-800 text-sm"
                  >
                    Download Spec
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </section>
  );
}
