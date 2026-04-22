"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Play, Building2, Users, Award } from "lucide-react";

const stats = [
  { label: "Enterprise Clients", value: "250+", icon: Building2 },
  { label: "Learners Upskilled", value: "50,000+", icon: Users },
  { label: "Completion Rate", value: "94%", icon: Award },
];

export default function Hero() {
  const videoRef = useRef<HTMLDivElement>(null);

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0a1628 0%, #112240 50%, #0f2a5e 100%)",
      }}
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Blue glow blobs */}
      <div
        className="absolute top-20 right-10 md:right-32 w-64 md:w-96 h-64 md:h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #2563eb, transparent)" }}
      />
      <div
        className="absolute bottom-32 left-8 md:left-24 w-48 md:w-72 h-48 md:h-72 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #f59e0b, transparent)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/25 rounded-full px-4 py-1.5 mb-6 fade-up">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-blue-300 text-sm font-medium">
                India&apos;s #1 Enterprise Learning Platform
              </span>
            </div>

            <h1
              className="text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold text-white leading-tight mb-6 fade-up-1"
              style={{ letterSpacing: "-0.02em" }}
            >
              Build Teams That{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #60a5fa, #f59e0b)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Lead Tomorrow
              </span>
            </h1>

            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-lg fade-up-2">
              Partner with IITs, IIMs, and global universities. Upskill your
              workforce with cohort-based programs, live mentorship from 500+
              practitioners, and analytics that prove ROI.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-12 fade-up-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-blue-600/30"
              >
                Get a Free Demo <ArrowRight size={17} />
              </a>
              <a
                href="#features"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2 bg-white/8 hover:bg-white/15 text-white font-semibold px-7 py-3.5 rounded-xl border border-white/15 transition-all"
              >
                <Play size={16} className="fill-current" /> See how it works
              </a>
            </div>

            {/* Trust logos */}
            <div className="fade-up-4">
              <p className="text-slate-500 text-xs uppercase tracking-widest font-medium mb-3">
                Trusted by teams at
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {["Infosys", "Wipro", "HCL", "Deloitte", "HDFC Bank", "Bajaj"].map((co) => (
                  <span key={co} className="text-slate-400 font-semibold text-sm opacity-70">
                    {co}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right — dashboard mockup */}
          <div className="relative fade-up-2">
            <div
              className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
              style={{ background: "rgba(255,255,255,0.04)" }}
            >
              {/* Mock browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10" style={{ background: "rgba(255,255,255,0.05)" }}>
                <span className="w-3 h-3 rounded-full bg-red-400/60" />
                <span className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <span className="w-3 h-3 rounded-full bg-green-400/60" />
                <div className="flex-1 mx-4 bg-white/8 rounded px-3 py-1 text-slate-400 text-xs">
                  enterprise.accredian.com/dashboard
                </div>
              </div>

              {/* Dashboard content */}
              <div className="p-5">
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { label: "Active Learners", value: "1,284", change: "+12%" },
                    { label: "Avg. Score", value: "87.4", change: "+5.2%" },
                    { label: "Completions", value: "96%", change: "+2%" },
                  ].map((card) => (
                    <div
                      key={card.label}
                      className="rounded-xl p-3"
                      style={{ background: "rgba(255,255,255,0.07)" }}
                    >
                      <p className="text-slate-400 text-xs mb-1">{card.label}</p>
                      <p className="text-white font-bold text-lg leading-none">{card.value}</p>
                      <p className="text-green-400 text-xs mt-1">{card.change}</p>
                    </div>
                  ))}
                </div>

                {/* Mock chart bars */}
                <div className="rounded-xl p-4 mb-4" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <p className="text-slate-400 text-xs mb-3">Learning progress — last 6 months</p>
                  <div className="flex items-end gap-2 h-20">
                    {[45, 62, 55, 78, 85, 92].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t-sm" style={{
                        height: `${h}%`,
                        background: i === 5
                          ? "linear-gradient(180deg, #60a5fa, #2563eb)"
                          : "rgba(96, 165, 250, 0.3)",
                        transition: `height 0.4s ease ${i * 0.07}s`,
                      }} />
                    ))}
                  </div>
                  <div className="flex justify-between mt-2">
                    {["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"].map((m) => (
                      <span key={m} className="text-slate-500 text-xs">{m}</span>
                    ))}
                  </div>
                </div>

                {/* Programs list */}
                <div className="space-y-2">
                  {[
                    { name: "Data Science & ML", progress: 78, learners: 234 },
                    { name: "Product Management", progress: 91, learners: 156 },
                    { name: "Cloud Architecture", progress: 64, learners: 198 },
                  ].map((prog) => (
                    <div
                      key={prog.name}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5"
                      style={{ background: "rgba(255,255,255,0.05)" }}
                    >
                      <div className="flex-1">
                        <p className="text-white text-xs font-medium">{prog.name}</p>
                        <div className="w-full h-1.5 rounded-full mt-1.5" style={{ background: "rgba(255,255,255,0.1)" }}>
                          <div
                            className="h-full rounded-full bg-blue-500"
                            style={{ width: `${prog.progress}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-slate-400 text-xs whitespace-nowrap">{prog.learners} learners</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div
              className="absolute -bottom-4 -left-4 bg-white rounded-xl px-4 py-2.5 shadow-xl border border-slate-100"
            >
              <p className="text-xs text-slate-500">Completion Rate</p>
              <p className="text-2xl font-extrabold text-blue-600">94%</p>
            </div>

            <div className="absolute -top-4 -right-4 bg-amber-400 rounded-xl px-4 py-2 shadow-xl">
              <p className="text-xs text-amber-900 font-medium">IIT & IIM Certified</p>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stats.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-4 rounded-2xl px-6 py-5"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div className="w-11 h-11 rounded-xl bg-blue-600/20 border border-blue-400/20 flex items-center justify-center text-blue-400">
                <Icon size={20} />
              </div>
              <div>
                <p className="text-white text-2xl font-extrabold leading-none">{value}</p>
                <p className="text-slate-400 text-sm mt-0.5">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
