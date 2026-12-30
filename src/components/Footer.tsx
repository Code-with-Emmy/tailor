"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useTrade } from "@/context/TradeContext";

const footerLinks = {
  Explore: [
    { label: "About Us", href: "/about" },
    { label: "Our Farms", href: "/farms" },
    { label: "Products Catalog", href: "/products" },
    { label: "Sustainability", href: "/sustainability" },
  ],
  Resources: [
    { label: "Blog & Insights", href: "/blog" },
    { label: "MABA Trade Pilot", href: "/maba" },
    { label: "Contact & Onboarding", href: "/contact" },
    { label: "FAQ", href: "/contact#faq" },
  ],
};

export default function Footer() {
  const { brand, setBrandKey } = useTrade();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="bg-[#071C0C] text-white pt-20 pb-12 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5">
            <Link
              href={brand.key === "maba" ? "/maba" : "/"}
              className="inline-flex items-center gap-2 text-white font-semibold tracking-[0.12em] text-lg uppercase"
            >
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#D4F34A]" />
              {brand.wordmark}
            </Link>
            <p className="mt-4 text-sm text-[#9EB3A3] leading-relaxed max-w-sm">
              Connecting verified African farmers and manufacturers directly to
              wholesale distributors through transparent catalogs and frictionless
              bulk ordering.
            </p>

            {/* Onboarding / Consultation Form */}
            <form onSubmit={handleSubmit} className="mt-7 max-w-md">
              <label htmlFor="trade-email" className="sr-only">
                Work or distributor email
              </label>
              {submitted ? (
                <div className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#113219] border border-[#D4F34A]/40 text-sm text-[#D4F34A]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Received! Our trade onboarding team will reach out.</span>
                </div>
              ) : (
                <div className="flex items-center bg-white/5 border border-white/15 rounded-full p-1.5 focus-within:border-[#D4F34A]/60 transition-colors">
                  <input
                    id="trade-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email to join the pilot"
                    className="w-full bg-transparent px-4 text-sm text-white placeholder:text-white/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 group inline-flex items-center gap-2 bg-[#D4F34A] hover:bg-[#C4E832] text-[#0A2611] text-xs font-semibold pl-4 pr-1.5 py-1.5 rounded-full transition-colors cursor-pointer"
                  >
                    <span>Join Pilot</span>
                    <span className="w-7 h-7 rounded-full bg-[#0A2611] text-white flex items-center justify-center">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-white/60">
                  {heading}
                </h3>
                <ul className="mt-4 space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#9EB3A3] hover:text-[#D4F34A] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white/60">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#9EB3A3]">
                <li>
                  <a
                    href={`mailto:${brand.email}`}
                    className="hover:text-[#D4F34A] transition-colors"
                  >
                    {brand.email}
                  </a>
                </li>
                <li>Lagos, Nigeria · WAT</li>
                <li className="pt-2">
                  <Link
                    href={brand.key === "maba" ? "/" : "/maba"}
                    onClick={() =>
                      setBrandKey(brand.key === "maba" ? "verdanta" : "maba")
                    }
                    className="inline-flex items-center gap-1 text-xs text-white/50 hover:text-[#D4F34A] transition-colors"
                  >
                    <span>
                      Switch to{" "}
                      {brand.key === "maba" ? "Verdanta Demo" : "MABA Pilot"}
                    </span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>
            &copy; {new Date().getFullYear()} {brand.copyright}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Trade Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
