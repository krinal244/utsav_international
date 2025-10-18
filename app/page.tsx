"use client";


import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavbarLogo,
  NavbarButton,
} from "@/app/components/ui/resizable-navbar";
import Banner from "@/app/components/Banner";
import Products from "./products/page";
import AboutPage from "./about/page";
import ServicesPage from "./services/page";
import WhyChooseUsPage from "./why-choose-us/page";
import TestimonialsPage from "./testimonials/page";
import FaqsPage from "./faqs/page";
import ContactPage from "./contact/page";
import Footer from "@/app/components/Footer";
import React, { useState } from "react";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", link: "#" },
    { name: "Product", link: "#product" },
    { name: "About", link: "#about" },
    { name: "Services", link: "#services" },
    { name: "Why Choose Us", link: "#why-choose-us" },
    { name: "Testimonials", link: "#testimonials" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <>
      {/* 🌿 Navbar Section */}
      <Navbar>
        {/* Desktop Navbar */}
        <NavBody>
          <NavbarLogo />
          <NavItems items={navItems} />
          <NavbarButton variant="gradient">Get Started</NavbarButton>
        </NavBody>

        {/* Mobile Navbar */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)}>
            {navItems.map((item, i) => (
              <a
                key={i}
                href={item.link}
                onClick={() => setMenuOpen(false)}
                className="w-full rounded-md px-4 py-2 text-lg font-medium text-neutral-700 hover:bg-gray-100 dark:text-neutral-200 dark:hover:bg-neutral-800"
              >
                {item.name}
              </a>
            ))}
            <NavbarButton variant="gradient" className="w-full">
              Get Started
            </NavbarButton>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
       <Banner />
       <Products />
       <AboutPage />
       <ServicesPage />
        <WhyChooseUsPage /> 
        <TestimonialsPage />
        <FaqsPage />
        <ContactPage />

      {/* 🌓 Spacer (optional)
      <div className="min-h-[60vh] bg-gradient-to-b from-[#0d0d0d] to-[#2b1e1e] flex items-center justify-center text-gray-400">
        <p>👋 Your content will go here</p>
      </div> */}

      {/* 🌙 Footer Section */}
      <Footer />
    </>
  );
}
