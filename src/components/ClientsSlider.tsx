"use client";

import React from "react";
import Image from "next/image";

const CLIENTS = [
  "vardhman.png", "sofat.png", "softlogic.png", "manas-hospital.png",
  "vjs.png", "mitra-eye.png", "nk-dairy.png", "mom-dad-finance.png",
  "itech.png", "ameritus.png", "safe-drive.png", "ananta-ayurveda.png",
  "sweepy-maid.png", "deepakheart.png", "meat-mechanics.png", "grand-pavilion.png",
  "sweepy-scrub.png", "kalyan-diagnostics.png", "italian-corner.png", "super.png",
  "ayush-ayurveda.jpg", "sha-clinics.png", "smile-zone.png", "taste-of-india.png",
  "ludhiana-dental.png", "avani.png", "bright-wood.png", "ludhianadental.png"
];

export default function ClientsSlider() {
  return (
    <section className="bg-[#f1f1f1] py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-serif font-semibold text-black">
            Our Clients
          </h2>
        </div>
      </div>

      {/* Mobile Pure-CSS Marquee Slider (zero JS main-thread loop) */}
      <div className="flex md:hidden overflow-hidden border-t border-b border-gray-100">
        <div className="flex animate-client-marquee whitespace-nowrap">
          {[...CLIENTS, ...CLIENTS].map((img, index) => (
            <div
              key={`${img}-${index}`}
              className="border-r border-gray-100 h-32 flex items-center justify-center p-8 min-w-[200px] shrink-0"
            >
              <div className="relative w-full h-full">
                <Image
                  src={`/images/clients/${img}`}
                  alt={img.replace(/\.[a-z]+$/i, "").replace(/-/g, " ")}
                  fill
                  sizes="160px"
                  loading="lazy"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop & Tablet Grid View */}
      <div className="hidden md:grid md:grid-cols-4 lg:grid-cols-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-l border-gray-100">
        {CLIENTS.map((img, index) => (
          <div
            key={index}
            className="border-b border-r border-gray-200 h-40 flex items-center justify-center p-8 transition-colors group"
          >
            <div className="relative w-full h-full">
              <Image
                src={`/images/clients/${img}`}
                alt={img.replace(/\.[a-z]+$/i, "").replace(/-/g, " ")}
                fill
                sizes="(max-width: 1200px) 25vw, 240px"
                loading="lazy"
                className="object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
