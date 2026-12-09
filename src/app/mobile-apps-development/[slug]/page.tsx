import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  HelpCircle,
  Layers,
  Smartphone,
} from "lucide-react";
import {
  MOBILE_APPS_CATALOG,
  getMobileAppBySlug,
} from "@/data/mobileApps";
import { CategoryIcon, FeatureIcon } from "@/components/MobileAppIcon";
import ContactFormSection from "@/components/ContactFormSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return MOBILE_APPS_CATALOG.map((app) => ({
    slug: app.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const app = getMobileAppBySlug(slug);
  if (!app) {
    return {
      title: "Mobile App Not Found | Fly Media Technology",
    };
  }

  return {
    title: app.seoTitle || `${app.name} (${app.category} App) | Fly Media Technology`,
    description: app.shortDescription,
    ...(app.seoKeywords ? { keywords: app.seoKeywords } : {}),
    alternates: {
      canonical: `https://flymediatech.com/mobile-apps-development/${app.slug}/`,
    },
    openGraph: {
      title: app.seoTitle || `${app.name} - ${app.tagline}`,
      description: app.shortDescription,
      url: `https://flymediatech.com/mobile-apps-development/${app.slug}/`,
      type: "website",
    },
  };
}

export default async function MobileAppDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const app = getMobileAppBySlug(slug);

  if (!app) {
    notFound();
  }

  const sameCategory = MOBILE_APPS_CATALOG.filter(
    (item) => item.category === app.category && item.slug !== app.slug
  );
  const otherCategories = MOBILE_APPS_CATALOG.filter(
    (item) => item.category !== app.category
  );
  const relatedApps = [...sameCategory, ...otherCategories].slice(0, 3);

  return (
    <main className="min-h-screen bg-[#F1F1F1] font-sans">
      {/* Hero Banner */}
      <section className="relative bg-[#0B0B0D] text-white pt-12 pb-20 lg:pt-16 lg:pb-24 overflow-hidden">
        <div
          className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${app.accentGradient}`}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb & Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-400 font-semibold"
            >
              <Link href="/" className="hover:text-[#ff9900] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/mobile-apps-development/"
                className="hover:text-[#ff9900] transition-colors"
              >
                Mobile Apps Development
              </Link>
              <span>/</span>
              <span className="text-gray-300">{app.category}</span>
              <span>/</span>
              <span className="text-[#ff9900]">{app.name}</span>
            </nav>

            <Link
              href="/mobile-apps-development/#app-categories"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-white/10 hover:bg-[#ff9900] hover:text-black px-4 py-2 rounded-full transition-colors border border-white/15"
            >
              <ArrowLeft className="w-4 h-4" />
              All Mobile Apps
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ff9900] text-black text-xs font-extrabold uppercase tracking-wider">
                  <CategoryIcon category={app.category} className="w-3.5 h-3.5" />
                  {app.category} App
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 text-gray-200 text-xs font-bold border border-white/15">
                  <Clock className="w-3.5 h-3.5 text-[#ff9900]" />
                  Delivery: {app.deliveryTimeline}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight leading-tight text-white">
                {app.h1Heading || app.name}
              </h1>

              <p className="text-lg sm:text-xl font-semibold text-[#ff9900]">
                {app.tagline}
              </p>

              {app.introParagraphs && app.introParagraphs.length > 0 ? (
                <div className="space-y-4 text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                  {app.introParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              ) : (
                <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                  {app.overview}
                </p>
              )}

              <div className="flex flex-wrap gap-2 pt-1">
                {app.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-xs font-bold text-gray-200"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-[#ff9900]" />
                    {platform}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href="#quote-section"
                  className="inline-flex items-center gap-2 bg-[#ff9900] text-black font-extrabold px-8 py-4 rounded-xl hover:bg-white transition-colors shadow-lg text-sm uppercase tracking-wider"
                >
                  Request Similar App
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/request-free-quote/"
                  className="inline-flex items-center gap-2 bg-white/10 text-white font-bold px-7 py-4 rounded-xl hover:bg-white/20 transition-colors border border-white/20 text-sm uppercase tracking-wider"
                >
                  Get Custom Quote
                </Link>
              </div>
            </div>

            {/* Right Visual Showcase: App Screens */}
            <div className="lg:col-span-5">
              <div
                className={`rounded-3xl p-6 sm:p-8 bg-gradient-to-br ${app.accentGradient} shadow-2xl`}
              >
                <div className="flex items-center justify-between text-white mb-5">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-widest text-white/80">
                      Included App Modules
                    </p>
                    <h2 className="text-xl font-serif font-bold">
                      Core Screen Architecture
                    </h2>
                  </div>
                  <Layers className="w-6 h-6 text-white/90" />
                </div>

                <div className="space-y-4">
                  {app.screens.map((screen, idx) => (
                    <div
                      key={screen.title}
                      className="bg-white/95 text-gray-900 rounded-2xl p-4 shadow-md border border-white/50"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2.5">
                          <span className="w-6 h-6 rounded-full bg-black text-[#ff9900] text-xs font-extrabold flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <div>
                            <h3 className="text-sm font-extrabold text-gray-900 leading-tight">
                              {screen.title}
                            </h3>
                            <p className="text-[11px] font-medium text-gray-500">
                              {screen.subtitle}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {screen.highlights.map((item) => (
                          <span
                            key={item}
                            className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-gray-100 text-gray-700"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {app.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-6 rounded-2xl bg-[#F8F8F8] border border-gray-200/80 text-center"
              >
                <p className="text-2xl sm:text-3xl font-serif font-extrabold text-black">
                  {metric.value}
                </p>
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#FA7E09] mt-1">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Aim / Service Vision Section */}
      {app.aimSection && (
        <section className="py-16 lg:py-20 bg-white border-b border-gray-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#FA7E09]">
                Service Vision
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-black leading-tight">
                {app.aimSection.heading}
              </h2>
              <div className="h-1.5 w-20 bg-[#ff9900] rounded-full" />
            </div>
            <div className="space-y-4 text-gray-700 text-base sm:text-lg leading-relaxed">
              {app.aimSection.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services Breakdown Section */}
      {app.servicesSection && (
        <section className="py-20 bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#FA7E09]">
                End-To-End Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-black leading-tight">
                {app.servicesSection.heading}
              </h2>
              <div className="h-1.5 w-20 bg-[#ff9900] rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {app.servicesSection.items.map((service, index) => (
                <div
                  key={service.title}
                  className="bg-[#F8F8F8] rounded-2xl p-7 border border-gray-200/80 space-y-4 hover:border-[#ff9900] hover:bg-white hover:shadow-lg transition-all duration-300"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black text-[#ff9900] text-sm font-extrabold">
                    0{index + 1}
                  </span>
                  <h3 className="text-xl font-bold text-black">
                    {service.title}
                  </h3>
                  <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                    {service.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Key Features Grid */}
      <section className="py-20 bg-[#F1F1F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#FA7E09]">
              Built For Performance &amp; Scale
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-black">
              Key Features Included in {app.name}
            </h2>
            <div className="h-1.5 w-20 bg-[#ff9900] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {app.features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-2xl p-7 border border-gray-200/80 shadow-sm hover:shadow-xl hover:border-[#ff9900]/50 transition-all duration-300 space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center">
                  <FeatureIcon name={feature.iconName} className="w-6 h-6 text-[#FA7E09]" />
                </div>
                <h3 className="text-lg font-bold text-black">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process & Digital Upscaling Sections */}
      {(app.processSection || app.upscaleSection) && (
        <section className="py-20 bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {app.processSection && (
              <div className="space-y-10">
                <div className="max-w-3xl space-y-3">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#FA7E09]">
                    Our Development Workflow
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-serif font-bold text-black leading-tight">
                    {app.processSection.heading}
                  </h3>
                  <div className="h-1.5 w-20 bg-[#ff9900] rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {app.processSection.steps.map((step, index) => (
                    <div
                      key={step.title}
                      className="bg-[#F8F8F8] rounded-2xl p-7 border border-gray-200/80 space-y-3 hover:border-[#ff9900] transition-colors"
                    >
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black text-[#ff9900] text-sm font-extrabold">
                        0{index + 1}
                      </span>
                      <h4 className="text-lg font-bold text-black">
                        {step.title}
                      </h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {app.upscaleSection && (
              <div className="bg-black text-white rounded-3xl p-8 sm:p-12 shadow-xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-3">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-[#ff9900]">
                      Digital Transformation
                    </span>
                    <h4 className="text-2xl sm:text-3xl font-serif font-bold leading-snug text-white">
                      {app.upscaleSection.heading}
                    </h4>
                  </div>
                  <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {app.upscaleSection.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-xl p-4"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#ff9900] shrink-0 mt-0.5" />
                        <span className="text-sm font-medium text-gray-100 leading-relaxed">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Technology Partner Section */}
      {app.partnerSection && (
        <section className="py-16 lg:py-20 bg-white border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-black text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#ff9900]">
                  Growth &amp; ROI Driven Ecosystem
                </span>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white leading-tight">
                  {app.partnerSection.heading}
                </h3>
                <div className="h-1.5 w-20 bg-[#ff9900] rounded-full" />
              </div>
              <div className="space-y-4 text-gray-300 text-base sm:text-lg leading-relaxed">
                {app.partnerSection.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Why Companies Can Rely On Us */}
      {app.relySection && (
        <section className="py-20 bg-[#F1F1F1] border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              {app.relySection.subheading && (
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#FA7E09]">
                  {app.relySection.subheading}
                </p>
              )}
              <h4 className="text-3xl sm:text-4xl font-serif font-bold text-black leading-tight">
                {app.relySection.heading}
              </h4>
              <div className="h-1.5 w-20 bg-[#ff9900] mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {app.relySection.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm space-y-3"
                >
                  <h5 className="text-lg font-bold text-black leading-snug">
                    {pillar.title}
                  </h5>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tech Stack & Deliverables */}
      <section className="py-20 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Tech Stack */}
            <div className="bg-[#F8F8F8] rounded-3xl p-8 sm:p-10 border border-gray-200 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-black text-[#ff9900] flex items-center justify-center">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl font-serif font-bold text-black">
                    Technology Stack
                  </h2>
                  <p className="text-xs font-semibold text-gray-500">
                    Modern, maintainable architecture customized for your brand
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {app.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm font-bold text-gray-800 shadow-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Deliverables */}
            <div className="bg-black text-white rounded-3xl p-8 sm:p-10 space-y-6 shadow-xl">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#ff9900]">
                  End-to-End Delivery
                </span>
                <h2 className="text-2xl font-serif font-bold mt-1">
                  What You Receive
                </h2>
              </div>

              <ul className="space-y-3.5">
                {app.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#ff9900] shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base font-medium text-gray-200">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      {app.faqs && app.faqs.length > 0 && (
        <section className="py-20 bg-white border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#FA7E09]">
                <HelpCircle className="w-4 h-4" />
                FAQ&apos;s
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-black">
                Frequently Asked Questions
              </h2>
              <div className="h-1.5 w-20 bg-[#ff9900] mx-auto rounded-full" />
            </div>

            <div className="space-y-4">
              {app.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-gray-200 bg-[#F8F8F8] open:bg-white open:border-[#ff9900]/60 open:shadow-md transition-all"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-6 font-bold text-base sm:text-lg text-black">
                    <span>{faq.question}</span>
                    <ChevronDown className="w-5 h-5 shrink-0 text-[#FA7E09] transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <div className="px-6 pb-6 text-sm sm:text-base text-gray-700 leading-relaxed border-t border-gray-100 pt-4">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: app.faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answer,
                  },
                })),
              }),
            }}
          />
        </section>
      )}

      {/* Related Apps */}
      <section className="py-20 bg-[#F1F1F1] border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#FA7E09]">
                More App Blueprints
              </span>
              <h2 className="text-3xl font-serif font-bold text-black mt-1">
                Explore Other Mobile Apps
              </h2>
            </div>
            <Link
              href="/mobile-apps-development/#app-categories"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-black hover:text-[#FA7E09] transition-colors"
            >
              View All Categories
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedApps.map((other) => (
              <Link
                key={other.slug}
                href={`/mobile-apps-development/${other.slug}/`}
                className="group bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#ff9900]/60 transition-all duration-300 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${other.badgeColor}`}
                  >
                    <CategoryIcon category={other.category} className="w-3.5 h-3.5" />
                    {other.category}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-black group-hover:text-[#FA7E09] transition-colors">
                    {other.name}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {other.shortDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-sm font-extrabold text-black group-hover:text-[#FA7E09]">
                  <span>View App Details</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Inquiry Form */}
      <div id="quote-section">
        <ContactFormSection />
      </div>
    </main>
  );
}
