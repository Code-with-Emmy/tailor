"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { ARTICLES } from "@/lib/content";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Footer from "@/components/Footer";

const TAGS = [
  "All",
  "Sustainability",
  "Products",
  "Regenerative",
  "Innovation",
] as const;

export default function BlogPage() {
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const filtered =
    selectedTag === "All"
      ? ARTICLES
      : ARTICLES.filter((a) => a.tag === selectedTag);

  const [featured, ...rest] = filtered;

  return (
    <main className="min-h-screen bg-[#0A2611]">
      <Navbar />
      <PageHeader
        eyebrow="Field Notes & Research"
        title="Smart Farming Insights & Trade Stories"
        subtitle="Practical dispatches on climate-smart agronomy, post-harvest quality standards, and how digital catalogs accelerate African B2B distribution."
        image="/images/insight-climate.jpg"
      />

      <section className="bg-[#F6F7F5] text-[#0C140E] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-[#0C140E]/10">
            {TAGS.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0A2611] text-[#D4F34A]"
                      : "bg-white border border-[#0C140E]/12 text-[#0C140E]/75 hover:border-[#0A2611]"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          {/* Featured Lead Article */}
          {featured && (
            <Link
              href={`/blog/${featured.slug}`}
              className="mt-10 group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl border border-[#0C140E]/10 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all"
            >
              <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-full overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="lg:col-span-5 p-6 sm:p-10">
                <div className="flex items-center gap-3 text-xs text-[#5A665D]">
                  <span className="px-3 py-1 rounded-full bg-[#0A2611] text-[#D4F34A] font-semibold">
                    {featured.tag}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {featured.readTime}
                  </span>
                </div>
                <h2 className="mt-4 text-2xl sm:text-3xl font-semibold text-[#0C140E] group-hover:text-[#0A2611] leading-snug">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm text-[#5A665D] leading-relaxed">
                  {featured.excerpt}
                </p>
                <div className="mt-6 flex items-center justify-between text-xs font-semibold text-[#0A2611]">
                  <span>{featured.date}</span>
                  <span className="inline-flex items-center gap-1.5">
                    Read Article
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* Remaining Articles */}
          {rest.length > 0 && (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {rest.map((article) => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  className="group bg-white rounded-2xl border border-[#0C140E]/10 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg transition-all"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0A2611]/85 text-[#D4F34A] text-[11px] font-semibold">
                        {article.tag}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="text-[11px] text-[#5A665D]">
                        {article.date} · {article.readTime}
                      </div>
                      <h3 className="mt-2 text-lg font-semibold text-[#0C140E] group-hover:text-[#0A2611] leading-snug">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#5A665D] leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 text-xs font-semibold text-[#0A2611] inline-flex items-center gap-1">
                    <span>Read more</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
