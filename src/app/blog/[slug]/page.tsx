import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { ARTICLES } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <main className="min-h-screen bg-[#0A2611]">
      <Navbar />

      {/* Article Hero */}
      <article className="pt-32 pb-20 bg-[#0A2611] text-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4F34A] hover:underline mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to all insights
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#9EB3A3]">
            <span className="px-3 py-1 rounded-full bg-[#D4F34A] text-[#0A2611] font-semibold">
              {article.tag}
            </span>
            <span>{article.date}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1 className="mt-5 text-3xl sm:text-5xl font-medium tracking-tight leading-[1.12]">
            {article.title}
          </h1>
          <p className="mt-4 text-sm text-[#9EB3A3]">By {article.author}</p>

          <div className="mt-8 aspect-[16/9] rounded-3xl overflow-hidden bg-[#113219]">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </article>

      {/* Article Body */}
      <section className="bg-[#F6F7F5] text-[#0C140E] py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
          <p className="text-lg sm:text-xl font-medium text-[#0A2611] leading-relaxed">
            {article.excerpt}
          </p>
          {article.body.map((paragraph, i) => (
            <p
              key={i}
              className="text-base text-[#364239] leading-relaxed"
            >
              {paragraph}
            </p>
          ))}

          <div className="pt-8 mt-8 border-t border-[#0C140E]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-[#0C140E]">
                Ready to see the live distributor catalog?
              </h2>
              <p className="text-xs sm:text-sm text-[#5A665D]">
                Browse verified lots, MOQs, and instant proforma ordering.
              </p>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 bg-[#D4F34A] hover:bg-[#C4E832] text-[#0A2611] text-xs font-semibold pl-5 pr-1.5 py-1.5 rounded-full transition-colors self-start"
            >
              <span>Browse Pilot Catalog</span>
              <span className="w-7 h-7 rounded-full bg-[#0A2611] text-white flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Related Stories */}
      <section className="bg-[#0A2611] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="text-xl sm:text-2xl font-normal uppercase tracking-tight mb-8">
            More Field Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group rounded-2xl bg-[#113219] border border-white/10 p-6 flex items-center justify-between gap-4 hover:border-[#D4F34A]/50 transition-colors"
              >
                <div>
                  <span className="text-[11px] font-semibold text-[#D4F34A]">
                    {item.tag}
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-white group-hover:text-[#D4F34A] transition-colors">
                    {item.title}
                  </h3>
                </div>
                <span className="shrink-0 w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/75 group-hover:bg-[#D4F34A] group-hover:text-[#0A2611]">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
