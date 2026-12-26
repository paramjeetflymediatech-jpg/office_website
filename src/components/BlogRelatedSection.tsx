import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

interface RelatedPost {
  id: number;
  title: string;
  slug: string;
  date?: string;
  excerpt?: string;
  region?: string;
}

interface BlogRelatedSectionProps {
  posts: RelatedPost[];
  region?: "global" | "australia";
}

export default function BlogRelatedSection({
  posts,
  region = "global",
}: BlogRelatedSectionProps) {
  const isAu = region === "australia";

  const coreServices = isAu
    ? [
        { label: "SEO Services", href: "/australia/search-engine-optimization/" },
        { label: "Website Design", href: "/australia/web-design/" },
        { label: "Web Development", href: "/australia/web-development/" },
        { label: "Pay-Per-Click (PPC)", href: "/australia/pay-per-click/" },
        { label: "Digital Marketing", href: "/australia/digital-marketing/" },
      ]
    : [
        { label: "SEO Marketing Services", href: "/our-services/seo-marketing-services/" },
        { label: "Website Designing", href: "/our-services/web-designing/" },
        { label: "Web Development", href: "/our-services/web-development/" },
        { label: "PPC / Google Ads", href: "/pay-per-click-ppc/" },
        { label: "Digital Marketing", href: "/digital-marketing/" },
        { label: "Mobile App Development", href: "/mobile-apps-development/" },
      ];

  const getPostHref = (post: RelatedPost) =>
    post.region === "australia" || isAu ? `/australia/${post.slug}/` : `/${post.slug}/`;

  return (
    <section className="max-w-7xl mx-auto px-4 mt-14 space-y-10">
      {/* Core Services Internal Links */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 md:p-8">
        <h2 className="text-xl md:text-2xl font-serif font-bold text-black mb-4">
          Explore Our Digital Marketing &amp; Web Services
        </h2>
        <p className="text-sm text-gray-600 mb-5">
          Looking to put these strategies into action? Partner with Flymedia Technology across search, design, paid media, and mobile apps.
        </p>
        <div className="flex flex-wrap gap-3">
          {coreServices.map((srv) => (
            <Link
              key={srv.href}
              href={srv.href}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#EFEFEF] hover:bg-[#FA7E09] text-sm font-semibold text-black hover:text-white transition-colors"
            >
              {srv.label}
              <ArrowRight size={14} />
            </Link>
          ))}
        </div>
      </div>

      {/* Related Articles */}
      {posts.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 md:p-8">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="text-xl md:text-2xl font-serif font-bold text-black flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#FA7E09]" />
              Related Articles
            </h2>
            <Link
              href={isAu ? "/australia/blog/" : "/blog/"}
              className="text-sm font-bold text-[#FA7E09] hover:text-black transition-colors"
            >
              View All Posts
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map((post) => (
              <article
                key={post.id}
                className="border border-gray-100 rounded-xl p-5 bg-gray-50/70 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {post.date && (
                    <span className="text-xs font-semibold text-gray-500 block mb-2">
                      {post.date}
                    </span>
                  )}
                  <h3 className="text-base font-bold text-black leading-snug mb-2 line-clamp-2">
                    <Link href={getPostHref(post)} className="hover:text-[#FA7E09] transition-colors">
                      {post.title}
                    </Link>
                  </h3>
                </div>
                <Link
                  href={getPostHref(post)}
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-[#FA7E09] hover:text-black mt-3"
                >
                  Read Article <ArrowRight size={13} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
