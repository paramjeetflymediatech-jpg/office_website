import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

import DynamicSEO, {
  FooterScripts,
  GTMNoScript,
} from "@/components/DynamicSEO";

import ClientLayout from "@/components/ClientLayout";
import ClientSEO from "@/components/ClientSEO";
import FloatingButtons from "@/components/FloatingButtons";

import {
  getCachedSEOConfig,
  findPageSEOByPath,
  findBlogSEOBySlug,
  formatDynamicMetadata,
  normalizeCanonicalUrl,
  normalizeAssetUrl,
  cleanMetaText,
  getHreflangAlternates,
  normalizePathname,
} from "@/lib/seo-utils";

import { headers } from "next/headers";

export const dynamic = "force-dynamic";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

async function resolveRouteSEOContext() {
  const headersList = await headers();
  let pathname = headersList.get("x-pathname") || "/";
  if (!pathname || pathname === "" || pathname === "index") {
    pathname = "/";
  }

  let region = "global";
  if (pathname.startsWith("/canada") || pathname.includes("/canada/")) {
    region = "canada";
  } else if (pathname.startsWith("/australia") || pathname.includes("/australia/")) {
    region = "australia";
  }

  const [config, pageSeo] = await Promise.all([
    getCachedSEOConfig(region),
    findPageSEOByPath(pathname),
  ]);

  let blogSeo = null;
  const lastSegment = pathname.split("/").filter(Boolean).pop();
  if (!pageSeo && lastSegment) {
    blogSeo = await findBlogSEOBySlug(lastSegment);
  }

  return { pathname, region, config, pageSeo, blogSeo };
}

export async function generateMetadata(): Promise<Metadata> {
  const { pathname, region, config, pageSeo, blogSeo } = await resolveRouteSEOContext();
  const businessName = config?.businessName || "Fly Media Technology";
  const dynamicSeo = formatDynamicMetadata(pathname, businessName);

  const finalTitle =
    pageSeo?.title ||
    blogSeo?.metaTitle ||
    blogSeo?.title ||
    dynamicSeo.title;

  const finalDesc =
    cleanMetaText(
      pageSeo?.description ||
        blogSeo?.metaDescription ||
        blogSeo?.excerpt ||
        dynamicSeo.description,
      160
    ) || dynamicSeo.description;

  const finalKeywords =
    pageSeo?.keywords ||
    blogSeo?.keywords ||
    "digital marketing, SEO, SMO, website design, PPC, web development";

  const finalCanonical = normalizeCanonicalUrl(
    pageSeo?.canonicalUrl || blogSeo?.canonicalUrl,
    pathname
  );

  const robotsValue =
    pageSeo?.metaRobots ||
    blogSeo?.metaRobots ||
    "index, follow";
  const isNoIndex = robotsValue.toLowerCase().includes("noindex");
  const isNoFollow = robotsValue.toLowerCase().includes("nofollow");

  const ogImage = normalizeAssetUrl(
    pageSeo?.ogImage || blogSeo?.ogImage || blogSeo?.image
  );

  const languages = getHreflangAlternates(pathname);
  const ogLocale =
    region === "canada" ? "en_CA" : region === "australia" ? "en_AU" : "en_IN";

  return {
    metadataBase: new URL("https://flymediatech.com"),
    title: finalTitle,
    description: finalDesc,
    keywords: finalKeywords,
    robots: {
      index: !isNoIndex,
      follow: !isNoFollow,
      googleBot: {
        index: !isNoIndex,
        follow: !isNoFollow,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: finalCanonical,
      ...(languages ? { languages } : {}),
    },
    verification: {
      google: "A6y8CvpEQ9Tkn0I6JPDykgUl9e2vRCmBYZiHON-QEcw",
    },
    icons: {
      icon: [
        { url: "/logo.png", type: "image/png", sizes: "32x32" },
        { url: "/favicon.ico" },
      ],
      apple: "/logo.png",
    },
    openGraph: {
      title: pageSeo?.ogTitle || finalTitle,
      description: cleanMetaText(pageSeo?.ogDescription || finalDesc, 160),
      url: finalCanonical,
      siteName: businessName,
      locale: ogLocale,
      type: normalizePathname(pathname) !== "/" && Boolean(blogSeo) ? "article" : "website",
      images: ogImage ? [{ url: ogImage }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: pageSeo?.ogTitle || finalTitle,
      description: cleanMetaText(pageSeo?.ogDescription || finalDesc, 160),
      images: ogImage ? [ogImage] : [],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { region, config, pageSeo, blogSeo } = await resolveRouteSEOContext();
  const sampleTitle = `${blogSeo?.metaTitle || blogSeo?.title || ""}`;
  const isHindiPost = /[\u0900-\u097F]{4,}/.test(sampleTitle);
  const htmlLang = isHindiPost
    ? "hi"
    : region === "canada"
      ? "en-CA"
      : region === "australia"
        ? "en-AU"
        : "en-IN";

  return (
    <html
      lang={htmlLang}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <DynamicSEO
          config={config}
          pageSeo={pageSeo}
        />
      </head>

      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        <GTMNoScript config={config} />

        <ClientSEO />

        <ClientLayout>
          {children}
        </ClientLayout>

        <FloatingButtons />

        {/* FOOTER SCRIPTS ONLY */}
        <FooterScripts config={config} />
      </body>
    </html>
  );
}
