import React from "react";
import Link from "next/link";
import { Eye, ChevronRight, BookOpen } from "lucide-react";
import { getBlogs } from "@/app/actions/blog";
import SidebarContactForm from "@/components/SidebarContactForm";

export const dynamic = "force-dynamic";

interface BlogPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function AustraliaBlogPage({ searchParams }: BlogPageProps) {
  const { page } = await searchParams;
  const parsedPage = Number.parseInt(page || "1", 10);

  const allPosts = await getBlogs("australia");
  const blogPosts = allPosts.filter(
    (p: any) => p.slug && !String(p.slug).toLowerCase().includes("dasd")
  );

  const postsPerPage = 6;
  const totalPages = Math.max(1, Math.ceil(blogPosts.length / postsPerPage));
  const currentPage =
    Number.isFinite(parsedPage) && parsedPage >= 1
      ? Math.min(parsedPage, totalPages)
      : 1;

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = blogPosts.slice(indexOfFirstPost, indexOfLastPost);

  const pageHref = (pageNum: number) =>
    pageNum <= 1 ? "/australia/blog/" : `/australia/blog/?page=${pageNum}`;

  return (
    <main className="min-h-screen bg-[#EFEFEF] pb-20">
      {/* Full Width Headline Banner */}
      <section className="w-full pt-10 pb-16 md:pt-10 md:pb-12 mb-12" style={{ backgroundColor: '#FA7E09' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="relative inline-block">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2" style={{ fontFamily: '"Playfair Display", sans-serif' }}>
              Blog
            </h1>
            <span className="block w-16 border-t-[4px] border-black"></span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Sidebar Form - 4 columns on desktop (Appears LAST on mobile) */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <SidebarContactForm variant="orange" subject="Australia Blog Inquiry" />
          </div>

          {/* Main Blog Posts Content - 8 columns on desktop (Appears FIRST on mobile) */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            {blogPosts.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h2 className="text-xl font-bold text-gray-900 mb-1">No blog posts found</h2>
                <p className="text-gray-500">Please seed database or add blogs in your Admin dashboard.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8">
                {currentPosts.map((post: any) => (
                  <article key={post.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group flex flex-col hover:shadow-md transition-shadow">
                    {post.image && (
                      <div className="relative overflow-hidden bg-gray-50 aspect-video">
                        <Link href={`/australia/${post.slug}/`}>
                          <img
                            loading="lazy"
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-contain p-2 transition-transform duration-500"
                          />
                        </Link>
                      </div>
                    )}

                    <div className="p-6 flex flex-col flex-grow">
                      <h2 className="text-xl font-bold text-black mb-3 hover:text-[#FA7E09] transition-colors leading-tight line-clamp-2 min-h-[3.5rem]">
                        <Link href={`/australia/${post.slug}/`}>
                          {post.title}
                        </Link>
                      </h2>

                      <div
                        className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3"
                        dangerouslySetInnerHTML={{ __html: post.excerpt || "" }}
                      />

                      <div className="mt-auto">
                        <Link href={`/australia/${post.slug}/`} className="text-[#FA7E09] font-bold text-sm uppercase tracking-wide flex items-center gap-1 hover:text-black transition-colors mb-6">
                          Read More <ChevronRight size={16} />
                        </Link>

                        <div className="flex items-center justify-between text-[12px] text-gray-500 pt-4 border-t border-gray-100">
                          <div className="flex flex-col gap-1">
                            <span className="font-semibold text-black">{post.date}</span>
                            <span>Australia Digital Insights</span>
                          </div>
                          <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-full">
                            <Eye size={12} className="text-gray-400" />
                            <span className="font-bold text-gray-700">{post.views} views</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Crawlable Link Pagination */}
            {blogPosts.length > postsPerPage && (
              <nav className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-8" aria-label="Pagination">
                {currentPage > 1 && (
                  <Link
                    href={pageHref(currentPage - 1)}
                    rel="prev"
                    className="px-3 h-10 flex items-center justify-center rounded-lg font-bold bg-white text-black hover:bg-[#ff9900] hover:text-white shadow-sm transition-colors text-sm"
                  >
                    Prev
                  </Link>
                )}

                {Array.from({ length: totalPages }).map((_, index) => {
                  const pageNumber = index + 1;

                  if (
                    pageNumber === 1 ||
                    pageNumber === totalPages ||
                    (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                  ) {
                    return (
                      <Link
                        key={pageNumber}
                        href={pageHref(pageNumber)}
                        aria-current={currentPage === pageNumber ? "page" : undefined}
                        className={`w-10 h-10 flex items-center justify-center rounded-lg font-bold shadow-sm transition-colors ${
                          currentPage === pageNumber
                            ? 'bg-[#ff9900] text-white'
                            : 'bg-white text-black hover:bg-[#ff9900] hover:text-white'
                        }`}
                      >
                        {pageNumber}
                      </Link>
                    );
                  } else if (
                    pageNumber === currentPage - 2 ||
                    pageNumber === currentPage + 2
                  ) {
                    return <span key={pageNumber} className="w-10 h-10 flex items-center justify-center text-gray-500 font-bold tracking-widest">...</span>;
                  }
                  return null;
                })}

                {currentPage < totalPages && (
                  <Link
                    href={pageHref(currentPage + 1)}
                    rel="next"
                    className="px-3 h-10 flex items-center justify-center rounded-lg font-bold bg-white text-black hover:bg-[#ff9900] hover:text-white shadow-sm transition-colors text-sm"
                  >
                    Next
                  </Link>
                )}
              </nav>
            )}
          </div>

        </div>
      </div>
    </main>
  );
}
