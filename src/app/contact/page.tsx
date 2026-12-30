"use client";

import { useState, FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Clock,
  Building2,
  Sprout,
} from "lucide-react";
import { useTrade } from "@/context/TradeContext";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

type InquiryRole = "distributor" | "producer";

export default function ContactPage() {
  const { brand } = useTrade();
  const [role, setRole] = useState<InquiryRole>("distributor");
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("Raw Cashew & Tree Nuts");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#0A2611]">
      <Navbar />
      <PageHeader
        eyebrow="Trade Onboarding & Support"
        title="Start a Pilot or Connect With Our Trade Desk"
        subtitle="Whether you are a wholesale distributor looking to source verified lots or a producer ready to list your products, our team responds within one business day."
        image="/images/insight-modern-era.jpg"
      />

      <section className="bg-[#F6F7F5] text-[#0C140E] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Trade Desk Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#0A2611] text-white p-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#D4F34A]">
                Direct Trade Desk
              </span>
              <h2 className="mt-3 text-2xl font-medium">
                Map Your 1-Category Pilot in 15 Minutes
              </h2>
              <p className="mt-3 text-sm text-[#9EB3A3] leading-relaxed">
                We help agricultural networks, cooperatives, and wholesalers
                launch a clean digital catalog and bulk ordering flow without
                disrupting existing operations.
              </p>

              <ul className="mt-8 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#D4F34A] mt-1 shrink-0" />
                  <div>
                    <div className="text-xs text-[#9EB3A3]">Trade Email</div>
                    <a
                      href={`mailto:${brand.email}`}
                      className="font-medium hover:text-[#D4F34A]"
                    >
                      {brand.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D4F34A] mt-1 shrink-0" />
                  <div>
                    <div className="text-xs text-[#9EB3A3]">Operations Hub</div>
                    <div className="font-medium">Lagos, Nigeria (WAT)</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#D4F34A] mt-1 shrink-0" />
                  <div>
                    <div className="text-xs text-[#9EB3A3]">Response Window</div>
                    <div className="font-medium">
                      Mon – Fri · 8:00 AM – 6:00 PM WAT
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Interactive Onboarding Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#0C140E]/10 p-7 sm:p-10 shadow-sm">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="w-14 h-14 rounded-2xl bg-[#0A2611] text-[#D4F34A] flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-semibold text-[#0C140E]">
                  Inquiry Received
                </h2>
                <p className="mt-2 text-sm text-[#5A665D] max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold">{name}</span>. Our{" "}
                  {role === "distributor"
                    ? "distributor sourcing"
                    : "producer onboarding"}{" "}
                  coordinator will reach out to{" "}
                  <span className="font-semibold">{email}</span> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setOrganization("");
                    setEmail("");
                    setPhone("");
                    setMessage("");
                  }}
                  className="mt-7 px-6 py-2.5 rounded-full bg-[#0A2611] text-[#D4F34A] text-xs font-semibold cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Role Switcher */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#5A665D] mb-2.5">
                    I am reaching out as a...
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRole("distributor")}
                      className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                        role === "distributor"
                          ? "bg-[#0A2611] text-[#D4F34A] border-[#0A2611]"
                          : "bg-[#F6F7F5] text-[#0C140E]/75 border-[#0C140E]/10 hover:border-[#0A2611]"
                      }`}
                    >
                      <Building2 className="w-4 h-4" />
                      <span>Wholesale Distributor</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole("producer")}
                      className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                        role === "producer"
                          ? "bg-[#0A2611] text-[#D4F34A] border-[#0A2611]"
                          : "bg-[#F6F7F5] text-[#0C140E]/75 border-[#0C140E]/10 hover:border-[#0A2611]"
                      }`}
                    >
                      <Sprout className="w-4 h-4" />
                      <span>Farmer / Manufacturer</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-medium text-[#5A665D]">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Flora Mbeledeogu"
                      className="mt-1.5 w-full rounded-xl bg-[#F6F7F5] border border-[#0C140E]/12 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0A2611]"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-[#5A665D]">
                      {role === "distributor"
                        ? "Company / Distribution Firm *"
                        : "Farm / Cooperative / Factory *"}
                    </span>
                    <input
                      type="text"
                      required
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder={
                        role === "distributor"
                          ? "e.g. West Coast Foods Ltd"
                          : "e.g. Ogbomoso Agro Co-op"
                      }
                      className="mt-1.5 w-full rounded-xl bg-[#F6F7F5] border border-[#0C140E]/12 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0A2611]"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-medium text-[#5A665D]">
                      Work Email *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-xl bg-[#F6F7F5] border border-[#0C140E]/12 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0A2611]"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-[#5A665D]">
                      Phone / WhatsApp *
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 800 000 0000"
                      className="mt-1.5 w-full rounded-xl bg-[#F6F7F5] border border-[#0C140E]/12 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0A2611]"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-medium text-[#5A665D]">
                    Primary Product Category
                  </span>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1.5 w-full rounded-xl bg-[#F6F7F5] border border-[#0C140E]/12 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0A2611]"
                  >
                    <option>Raw Cashew &amp; Tree Nuts</option>
                    <option>Unrefined Shea Butter &amp; Oils</option>
                    <option>Dried Ginger, Spices &amp; Sesame</option>
                    <option>Cocoa Beans &amp; Processed Grains</option>
                    <option>Cassava Flour &amp; Packaged Foods</option>
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-[#5A665D]">
                    {role === "distributor"
                      ? "Monthly Volume & Delivery Needs"
                      : "Available Supply Capacity & Location"}
                  </span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      role === "distributor"
                        ? "Tell us what products, grades, and monthly volumes you source..."
                        : "Share your product grades, packaging sizes, and monthly output..."
                    }
                    className="mt-1.5 w-full rounded-xl bg-[#F6F7F5] border border-[#0C140E]/12 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0A2611]"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full sm:w-auto group inline-flex items-center justify-between gap-4 bg-[#D4F34A] hover:bg-[#C4E832] text-[#0A2611] text-sm font-semibold pl-6 pr-2 py-2 rounded-full transition-colors cursor-pointer"
                >
                  <span>
                    {role === "distributor"
                      ? "Request Distributor Access"
                      : "Apply as Verified Producer"}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#0A2611] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <FaqSection brand={brand} />
      <Footer />
    </main>
  );
}
