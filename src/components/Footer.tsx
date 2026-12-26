"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  SOCIAL_LINKS,
  QUICK_LINKS,
  OUR_SERVICES,
  LOCATIONS
} from "@/constants";

const SocialIcon = ({ d, name, href }: { d: string; color?: string; name: string; href: string }) => (
  <Link
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Follow Flymedia Technology on ${name}`}
    className="text-white hover:text-[#ff9900] transition-colors"
  >
    <svg
      aria-hidden="true"
      className="h-6 w-6 fill-current cursor-pointer"
      viewBox="0 0 24 24"
    >
      <path d={d} />
    </svg>
  </Link>
);

const FooterLocationMap = ({ title, address, mapUrl }: { title: string; address: string; mapUrl: string }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <MapPin size={24} fill="black" className="text-[#ff9900]" />
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      <p className="text-sm text-white/90 leading-snug font-medium min-h-[40px]">
        {address}
      </p>
      <div className="relative h-48 w-full overflow-hidden border border-white/15 bg-zinc-900 shadow-2xl rounded-sm">
        {loaded ? (
          <iframe
            title={`${title} Location Map`}
            src={mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="opacity-95"
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            aria-label={`Load interactive Google Map for ${title}`}
            className="w-full h-full flex flex-col items-center justify-center gap-3 p-4 text-center bg-gradient-to-br from-zinc-900 via-zinc-800 to-black hover:from-zinc-800 hover:to-zinc-900 transition-colors cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-[#ff9900] text-black flex items-center justify-center shadow-lg">
              <MapPin size={20} />
            </div>
            <div className="space-y-1">
              <span className="block text-sm font-bold text-white">{title}</span>
              <span className="inline-block text-xs font-semibold text-[#ffcc33] underline">
                Click to Load Interactive Map
              </span>
            </div>
          </button>
        )}
      </div>
    </div>
  );
};

export default function Footer() {
  const pathname = usePathname();
  const isAustralia = pathname === "/australia/about-us" || pathname?.startsWith("/australia");
  const isCanada = pathname === "/canada" || pathname?.startsWith("/canada");

  const phone = isAustralia
    ? "+61 434 500 077"
    : isCanada
      ? "+1 236-885-5725"
      : "+91-98884-84310";

  const phoneTel = isAustralia
    ? "+61434500077"
    : isCanada
      ? "+12368855725"
      : "+919888484310";

  const quickLinks = isAustralia
    ? [
        { name: "About Us", href: "/australia/about-us" },
        { name: "How We Work", href: "/how-we-work" },
        { name: "Blog", href: "/australia/blog" },
        { name: "Contact Us", href: "/australia/contact-us" },
      ]
    : isCanada
      ? [
          { name: "About Us", href: "/canada/about-us" },
          { name: "Portfolio", href: "/canada/portfolio" },
          { name: "Blog", href: "/blog" },
          { name: "Contact Us", href: "/canada/contact-us" },
        ]
      : QUICK_LINKS;

  const services = isAustralia
    ? [
        { name: "Web Designing", href: "/australia/web-design" },
        { name: "Digital Consultancy", href: "/australia/digital-consultancy" },
        { name: "Mobile Marketing", href: "/australia/mobile-marketing" },
        { name: "Youtube Advertising", href: "/australia/youtube-advertising-agency-sydney" },
        { name: "Reputation Management", href: "/australia/reputation-management" },
        { name: "Paid Search Agency", href: "/australia/paid-search-agency-sydney" },
        { name: "Website Development", href: "/australia/web-development" },
        { name: "Google Display Ads", href: "/australia/google-display-advertising-agency" },
        { name: "Facebook Marketing", href: "/australia/facebook-marketing-sydney" },
        { name: "Google Shopping Ads", href: "/australia/google-shopping-ads-agency-sydney" },
        { name: "Content Strategy", href: "/australia/content-marketing-strategy" },
      ]
    : isCanada
      ? [
          { name: "Web Designing", href: "/canada/web-designing" },
          { name: "Digital Marketing Agency", href: "/canada/digital-marketing-agency-in-edmonton" },
          { name: "Website Designing Vancouver", href: "/canada/website-designing-company-in-vancouver" },
          { name: "Google Adwords Vancouver", href: "/canada/google-adwords-company-in-vancouver" },
          { name: "SEO Agency Vancouver", href: "/canada/seo-agency-seo-experts-in-vancouver" },
          { name: "Mobile App Dev Vancouver", href: "/canada/mobile-app-development-in-vancouver" },
          { name: "SMO Agency Vancouver", href: "/canada/smo-agency-smo-experts-in-vancouver" },
          { name: "Best Digital Marketing Agency", href: "/canada/best-digital-marketing-agency-in-vancouver" },
          { name: "AI SEO Agency Vancouver", href: "/canada/ai-seo-agency-in-vancouver" },
          { name: "E-Commerce SEO Vancouver", href: "/canada/e-commerce-seo-agency-in-vancouver" },
          { name: "Best Digital Marketing Agency Toronto", href: "/canada/best-digital-marketing-agency-in-toronto" },
          { name: "Best Digital Marketing Agency Montreal", href: "/canada/best-digital-marketing-agency-in-montreal" },
          { name: "Best Digital Marketing Agency Winnipeg", href: "/canada/best-digital-marketing-agency-in-winnipeg" },
          { name: "Best Digital Marketing Agency Calgary", href: "/canada/best-digital-marketing-agency-in-calgary" },
          { name: "Best Digital Marketing Agency Ottawa", href: "/canada/best-digital-marketing-agency-in-ottawa" },
          { name: "Best Digital Marketing Agency Quebec City", href: "/canada/best-digital-marketing-agency-in-quebec-city" },
        ]
      : OUR_SERVICES;

  return (
    <footer className="relative bg-black pt-16 pb-4 text-white overflow-hidden font-sans">
      {/* Star Background Effect */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <div className="absolute inset-0  bg-cover"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section: Branding + Locations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & Contacts Column */}
          <div className="space-y-8">
            <div className="relative h-16 w-full max-w-[240px]">
              <Image
                src="/dropdown-icons/logo-white.png"
                alt="Logo"
                fill
                sizes="(max-width: 768px) 100vw, 240px"
                className="object-contain object-left"
                priority
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm font-semibold">
                <a href={`tel:${phoneTel}`} className="flex items-center gap-3 hover:text-[#ff9900] transition-colors">
                  <Phone size={20} className="text-[#ff9900]" />
                  <span className="text-white">{phone}</span>
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold">
                <a href="mailto:anujguptaflymedia@gmail.com" className="flex items-center gap-3 hover:text-[#ff9900] transition-colors">
                  <Mail size={20} className="text-[#ff9900]" />
                  <span className="text-white">anujguptaflymedia@gmail.com</span>
                </a>
              </div>
            </div>

            {/* Badges */}
            <div className="flex gap-4 pt-2">
              <Link
                href="https://www.google.com/partners/agency?id=6034178446"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Flymedia Technology Google Premier Partner Profile"
                className="relative h-30 w-30 overflow-hidden shadow-xl"
              >
                <Image
                  src="/dropdown-icons/PremierBadge.webp"
                  alt="Google Partner"
                  fill
                  sizes="112px"
                  loading="lazy"
                  className="object-contain"
                />
              </Link>
              {!isAustralia && (
                <div className="relative h-30 w-30">
                  <Image
                    src="/dropdown-icons/pghoepwe.webp"
                    alt="PhonePe Partner"
                    fill
                    sizes="112px"
                    loading="lazy"
                    className="object-contain"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Locations Columns (click-to-load maps avoid 3x heavy Google Maps embeds on initial load) */}
          {LOCATIONS.map((loc, i) => (
            <FooterLocationMap key={i} title={loc.title} address={loc.address} mapUrl={loc.mapUrl} />
          ))}
        </div>

        {/* Bottom Section: Links, Techs, Payments */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12  border-white/10 ">
          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xl font-bold uppercase tracking-tight mb-8 border-l-4 border-[#ff9900] pl-4 leading-none">Quick Links</h3>
            <div className={`grid grid-cols-1 ${isAustralia || isCanada ? '' : 'md:grid-cols-2'} gap-x-8 gap-y-3.5 text-[12.4px] text-white font-medium`}>
              {quickLinks.map((link, i) => (
                <Link key={i} href={link.href} className="transition-colors hover:text-[#ff9900]">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-5">
            <h3 className="text-xl font-bold uppercase tracking-tight mb-8 border-l-4 border-[#ff9900] pl-4 leading-none">Our Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3.5 text-[12.4px] text-white font-medium">
              <div className="flex flex-col gap-3.5">
                {services.slice(0, Math.ceil(services.length / 2)).map((link, i) => (
                  <Link key={i} href={link.href} className="transition-colors hover:text-[#ff9900]">
                    {link.name}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-3.5">
                {services.slice(Math.ceil(services.length / 2)).map((link, i) => (
                  <Link key={i} href={link.href} className="transition-colors leading-tight hover:text-[#ff9900]">
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* CMS, Payments & Social */}
          <div className="lg:col-span-4 space-y-8">
            <div>
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2 uppercase tracking-wide">
                <span>CMS Platforms We Deal</span>
              </h3>
              <div className="relative h-8 w-full cursor-pointer">
                <Image
                  src="/dropdown-icons/techs.webp"
                  alt="CMS Platforms"
                  fill
                  sizes="400px"
                  loading="lazy"
                  className="object-contain object-left"
                />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6 uppercase tracking-wide">Payment Gateways</h3>
              <div className="relative h-8 w-full  cursor-pointer">
                <Image
                  src="/dropdown-icons/payments.webp"
                  alt="Payment Gateways"
                  fill
                  sizes="400px"
                  loading="lazy"
                  className="object-contain object-left"
                />
              </div>
            </div>

            <div className=" border-t border-white/5">
              <h3 className="text-lg font-bold mb-6 uppercase tracking-wide">Follow / Contact Us</h3>
              <div className="flex gap-5">
                {SOCIAL_LINKS.map(social => (
                  <SocialIcon key={social.name} {...social} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="mt-10 pt-5 border-t border-white/10 text-center max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[13px] font-semibold text-white ">
            Copyright © 2011 - 2026 Flymediatech.com. All Rights Reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-[13px] font-semibold text-gray-300">
            <Link href="/pricing/" className="hover:text-[#ff9900] transition-colors">
              Pricing
            </Link>
            <span>|</span>
            <Link href="/refund-policy/" className="hover:text-[#ff9900] transition-colors">
              Refund Policy
            </Link>
            <span>|</span>
            <Link href="/privacy-policy/" className="hover:text-[#ff9900] transition-colors">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="/terms-conditions/" className="hover:text-[#ff9900] transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>



      <div className="fixed bottom-24 right-8 z-[60] lg:hidden">
        {/* Mobile only call button if needed, but the original snippet had fixed WhatsApp only */}
      </div>
    </footer>
  );
}
