"use client";

import React, { useRef, useEffect } from "react";

const banners = [
  { id: 1, src: "/1.jpg", alt: "Banner 1" },
  { id: 2, src: "/2.jpg", alt: "Banner 2" },
  { id: 3, src: "/3.jpg", alt: "Banner 3" },
  { id: 4, src: "/4.jpg", alt: "Banner 4" },
];

export default function Banner() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let animation: number;
    let position = 0;
    const scrollSpeed = 3.5; // 🚀 Faster smooth scrolling

    const animate = () => {
      position -= scrollSpeed;
      if (Math.abs(position) >= track.scrollWidth / 2) position = 0;
      track.style.transform = `translateX(${position}px)`;
      animation = requestAnimationFrame(animate);
    };

    animation = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animation);
  }, []);

  const doubled = [...banners, ...banners];

  return (
    <section className="relative w-full overflow-hidden bg-[#f0f5e0] py-12 md:py-16">
      <div
        ref={trackRef}
        className="flex transition-none ease-linear"
        style={{
          width: "max-content",
          whiteSpace: "nowrap",
        }}
      >
        {doubled.map((b, i) => (
          <div key={i} className="inline-block m-0 p-0">
            <img
              src={b.src}
              alt={b.alt}
              draggable={false}
              className="align-top select-none"
              style={{
                width: "100vw", // full width, no gaps
                height: "auto", // keeps proportions
                objectFit: "contain", // ensures full image visible
                display: "block",
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
