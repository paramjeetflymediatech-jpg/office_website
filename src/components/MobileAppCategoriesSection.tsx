"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Layers, Smartphone } from "lucide-react";
import {
  MOBILE_APPS_CATALOG,
  MOBILE_APP_CATEGORIES,
  type MobileAppCategory,
} from "@/data/mobileApps";
import { CategoryIcon } from "@/components/MobileAppIcon";

type FilterValue = "All" | MobileAppCategory;

export default function MobileAppCategoriesSection() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("All");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: MOBILE_APPS_CATALOG.length,
    };
    for (const cat of MOBILE_APP_CATEGORIES) {
      counts[cat] = MOBILE_APPS_CATALOG.filter((app) => app.category === cat).length;
    }
    return counts;
  }, []);

  const filteredApps = useMemo(() => {
    if (activeCategory === "All") {
      return MOBILE_APPS_CATALOG;
    }
    return MOBILE_APPS_CATALOG.filter((app) => app.category === activeCategory);
  }, [activeCategory]);

  const filterOptions: FilterValue[] = ["All", ...MOBILE_APP_CATEGORIES];

  return (
    <section
      id="app-categories"
      aria-labelledby="app-categories-heading"
      className="py-20 lg:py-28 bg-white border-t border-gray-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-xs font-extrabold uppercase tracking-widest text-[#FA7E09]">
            <Layers className="w-3.5 h-3.5" />
            App Categories &amp; Solutions
          </span>
          <h2
            id="app-categories-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-black leading-tight"
          >
            Explore Mobile Apps By Category
          </h2>
          <div className="h-1.5 w-20 bg-[#ff9900] mx-auto rounded-full" />
          <p className="text-gray-600 text-base md:text-lg font-medium leading-relaxed pt-2">
            From high-converting E-Commerce stores and digital Books libraries to
            Telehealth and Food Delivery, select a category below and click any app to
            explore its complete features and architecture.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter mobile apps by category"
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12"
        >
          {filterOptions.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9900] ${
                  isActive
                    ? "bg-black text-white border-black shadow-lg"
                    : "bg-[#F5F5F5] text-gray-800 border-gray-200 hover:border-[#ff9900] hover:bg-orange-50/70"
                }`}
              >
                {category !== "All" && (
                  <CategoryIcon
                    category={category}
                    className={`w-4 h-4 ${isActive ? "text-[#ff9900]" : "text-gray-600"}`}
                  />
                )}
                <span>{category}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                    isActive
                      ? "bg-[#ff9900] text-black"
                      : "bg-white text-gray-600 border border-gray-200"
                  }`}
                >
                  {categoryCounts[category] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredApps.map((app) => (
            <Link
              key={app.slug}
              href={`/mobile-apps-development/${app.slug}/`}
              className="group flex flex-col bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-2xl hover:border-[#ff9900]/60 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9900]"
            >
              {/* Visual Preview Header */}
              <div
                className={`relative p-6 bg-gradient-to-br ${app.accentGradient} text-white overflow-hidden`}
              >
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-bold tracking-wide text-white border border-white/25">
                    <CategoryIcon category={app.category} className="w-3.5 h-3.5" />
                    {app.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-black/25 px-2.5 py-1 rounded-full text-white/95">
                    <Clock className="w-3 h-3" />
                    {app.deliveryTimeline}
                  </span>
                </div>

                {/* Mini Mobile Mockup Preview */}
                <div className="bg-white/95 text-gray-900 rounded-xl p-4 shadow-xl border border-white/40 transform group-hover:scale-[1.02] transition-transform duration-300">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-black text-[#ff9900] flex items-center justify-center">
                        <CategoryIcon category={app.category} className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-extrabold text-gray-900 leading-none">
                          {app.name}
                        </p>
                        <p className="text-[10px] text-gray-500 font-semibold mt-0.5">
                          {app.screens[0]?.title ?? "Interactive Mobile UI"}
                        </p>
                      </div>
                    </div>
                    <Smartphone className="w-4 h-4 text-gray-400" />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {(app.screens[0]?.highlights ?? []).map((highlight, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-bold px-2 py-1 rounded-md bg-gray-100 text-gray-700"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-3">
                  <h3 className="text-xl font-serif font-bold text-black group-hover:text-[#FA7E09] transition-colors">
                    {app.name}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    {app.tagline}
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {app.shortDescription}
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-gray-100">
                  <div className="flex flex-wrap gap-1.5">
                    {app.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-gray-100 text-gray-700"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm font-extrabold text-black group-hover:text-[#FA7E09] transition-colors">
                    <span>View App Details</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
