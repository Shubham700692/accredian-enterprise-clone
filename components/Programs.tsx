"use client";

import { Clock, Users, Star, ArrowRight } from "lucide-react";

const programs = [
  {
    category: "Data & AI",
    title: "Applied Data Science & Machine Learning",
    partner: "IIT Roorkee",
    duration: "6 months",
    learners: "12,400+",
    rating: 4.9,
    tag: "Most Popular",
    tagColor: "bg-blue-100 text-blue-700",
    accentColor: "#2563eb",
  },
  {
    category: "Product",
    title: "Product Management for Tech Leaders",
    partner: "IIM Ahmedabad",
    duration: "4 months",
    learners: "8,200+",
    rating: 4.8,
    tag: "High ROI",
    tagColor: "bg-amber-100 text-amber-700",
    accentColor: "#d97706",
  },
  {
    category: "Leadership",
    title: "Digital Transformation & Strategy",
    partner: "SP Jain",
    duration: "5 months",
    learners: "6,700+",
    rating: 4.7,
    tag: "For CXOs",
    tagColor: "bg-violet-100 text-violet-700",
    accentColor: "#7c3aed",
  },
  {
    category: "Engineering",
    title: "Cloud Architecture & DevOps",
    partner: "IIT Bombay",
    duration: "6 months",
    learners: "9,100+",
    rating: 4.8,
    tag: "New",
    tagColor: "bg-emerald-100 text-emerald-700",
    accentColor: "#059669",
  },
  {
    category: "Analytics",
    title: "Business Analytics & Decision Science",
    partner: "IIM Calcutta",
    duration: "4 months",
    learners: "7,500+",
    rating: 4.7,
    tag: "Finance Focused",
    tagColor: "bg-cyan-100 text-cyan-700",
    accentColor: "#0891b2",
  },
  {
    category: "HR",
    title: "HR Analytics & People Science",
    partner: "XLRI Jamshedpur",
    duration: "3 months",
    learners: "4,300+",
    rating: 4.9,
    tag: "HR Leaders",
    tagColor: "bg-rose-100 text-rose-700",
    accentColor: "#e11d48",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-blue-600 mb-3">
              Program Catalogue
            </span>
            <h2
              className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight"
              style={{ letterSpacing: "-0.02em" }}
            >
              Co-designed with{" "}
              <span className="gradient-text">India&apos;s finest institutions</span>
            </h2>
          </div>
          <p className="text-slate-500 max-w-xs text-sm leading-relaxed">
            All programs carry institutional certification and are built for
            immediate job applicability—not just theoretical depth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {programs.map((prog) => (
            <div
              key={prog.title}
              className="border border-slate-100 rounded-2xl overflow-hidden card-hover group bg-white"
            >
              {/* Color top stripe */}
              <div
                className="h-1.5 w-full"
                style={{ background: prog.accentColor }}
              />

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {prog.category}
                  </span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${prog.tagColor}`}>
                    {prog.tag}
                  </span>
                </div>

                <h3 className="text-slate-900 font-semibold text-base leading-snug mb-1">
                  {prog.title}
                </h3>

                <p className="text-sm text-blue-600 font-medium mb-4">
                  in partnership with {prog.partner}
                </p>

                <div className="flex items-center gap-4 text-sm text-slate-500 mb-5">
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} /> {prog.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users size={14} /> {prog.learners}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Star size={14} className="text-amber-400 fill-amber-400" /> {prog.rating}
                  </span>
                </div>

                <button className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 border border-blue-100 hover:border-blue-300 rounded-xl py-2.5 transition-colors group-hover:bg-blue-50">
                  View Program <ArrowRight size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-slate-500 text-sm mb-4">
            Don&apos;t see the right fit? We build custom programs for your exact needs.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
          >
            Request a custom program <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
