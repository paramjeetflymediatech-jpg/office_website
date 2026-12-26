import React from "react";
import Link from "next/link";
import { Eye, ChevronLeft } from "lucide-react";
import { getBlogBySlug, getRelatedBlogs, incrementBlogViews } from "@/app/actions/blog";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SidebarContactForm from "@/components/SidebarContactForm";
import BlogRelatedSection from "@/components/BlogRelatedSection";
import { cleanMetaText, normalizeAssetUrl, normalizeCanonicalUrl } from "@/lib/seo-utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) return {};

  const cleanDescription = cleanMetaText(blog.metaDescription || blog.excerpt, 155);
  const canonicalUrl = normalizeCanonicalUrl(blog.canonicalUrl, `/australia/${slug}/`);
  const ogImage = normalizeAssetUrl(blog.ogImage || blog.image);
  const robotsStr = (blog.metaRobots || "index, follow").toLowerCase();

  return {
    metadataBase: new URL("https://flymediatech.com"),
    title: blog.metaTitle || blog.title,
    description: cleanDescription,
    keywords: blog.keywords || blog.category,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: blog.ogTitle || blog.metaTitle || blog.title,
      description: cleanMetaText(blog.ogDescription || cleanDescription, 155),
      images: ogImage ? [{ url: ogImage }] : [],
      url: canonicalUrl,
      type: "article",
    },
    twitter: {
      card: (blog.twitterCard as "summary_large_image" | "summary") || "summary_large_image",
      title: blog.ogTitle || blog.metaTitle || blog.title,
      description: cleanMetaText(blog.ogDescription || cleanDescription, 155),
      images: ogImage ? [ogImage] : [],
    },
    robots: {
      index: !robotsStr.includes("noindex"),
      follow: !robotsStr.includes("nofollow"),
    },
  };
}

export default async function SingleBlogPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  await incrementBlogViews(blog.id);
  const relatedPosts = await getRelatedBlogs(blog.id, "australia", blog.category, 3);
  const canonicalUrl = normalizeCanonicalUrl(blog.canonicalUrl, `/australia/${slug}/`);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.metaTitle || blog.title,
    description: cleanMetaText(blog.metaDescription || blog.excerpt, 155),
    image: normalizeAssetUrl(blog.ogImage || blog.image),
    datePublished: blog.date || blog.createdAt,
    dateModified: blog.updatedAt || blog.date || blog.createdAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Flymedia Technology",
      logo: {
        "@type": "ImageObject",
        url: "https://flymediatech.com/logo.png",
      },
    },
  };

  return (
    <main className="min-h-screen bg-[#EFEFEF] pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Full Width Headline Banner */}
      <section className="w-full pt-32 pb-16 md:pt-20 md:pb-24 mb-12" style={{ backgroundColor: '#FA7E09' }}>
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="relative inline-block flex-1">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 leading-tight max-w-4xl" style={{ fontFamily: '"Playfair Display", sans-serif' }}>
              {blog.title}
            </h1>
            <span className="block w-16 border-t-[4px] border-black mt-4"></span>
          </div>
          <Link
            href="/australia/blog/"
            className="inline-flex items-center gap-1 text-sm font-bold text-black hover:text-[#FA7E09] transition-colors bg-white px-5 py-2.5 rounded-xl shadow-sm w-fit shrink-0 md:mb-2"
          >
            <ChevronLeft size={16} /> All Posts
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Sidebar Form - 4 columns on desktop (Appears AFTER blog content on mobile) */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <SidebarContactForm variant="orange" subject={`Australia Blog Inquiry: ${blog.title}`} />
          </div>

          {/* Main Blog Post Content - 8 columns on desktop (Appears FIRST on mobile) */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <article className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              {blog.image && (
                <div className="w-full h-auto">
                  <img
                    loading="lazy"
                    src={blog.image}
                    className="w-full h-auto object-cover max-h-[500px]"
                    alt={blog.title}
                  />
                </div>
              )}

              <div className="p-8 md:p-12">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-8 pb-4 border-b border-gray-100">
                  <span className="font-medium text-black">{blog.date}</span>
                  <div className="flex items-center gap-1.5">
                    <Eye size={14} className="text-gray-400" />
                    <span>{blog.views + 1} views</span>
                  </div>
                </div>

                <div
                  className="prose prose-lg max-w-none prose-a:text-[#ff9900] prose-a:no-underline hover:prose-a:underline prose-headings:text-black prose-p:text-gray-600 prose-p:leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: blog.content }}
                />
              </div>
            </article>
          </div>

        </div>
      </div>

      <BlogRelatedSection posts={relatedPosts} region="australia" />
    </main>
  );
}
