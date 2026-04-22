"use client";

import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Accredian Enterprise transformed how we think about talent development. Within 6 months, our data engineering team's velocity improved by 40%. The ROI is undeniable.",
    name: "Priya Menon",
    role: "Chief People Officer",
    company: "Infosys BPM",
    initials: "PM",
    color: "bg-blue-600",
  },
  {
    quote:
      "The combination of IIT-quality curriculum and live mentorship is unlike anything else in the market. Our engineers are now capable of leading ML projects independently.",
    name: "Rahul Sharma",
    role: "VP Engineering",
    company: "HCL Technologies",
    initials: "RS",
    color: "bg-violet-600",
  },
  {
    quote:
      "We onboarded 300 managers across three geographies simultaneously. The enterprise dashboard made tracking trivially easy. Completion rates hit 96%—unprecedented for us.",
    name: "Anjali Desai",
    role: "Global L&D Head",
    company: "Deloitte India",
    initials: "AD",
    color: "bg-emerald-600",
  },
  {
    quote:
      "Our HR analytics capabilities went from near-zero to best-in-class in one cohort cycle. The XLRI partnership gave the credentials; Accredian gave the application.",
    name: "Vikram Nair",
    role: "CHRO",
    company: "HDFC Bank",
    initials: "VN",
    color: "bg-amber-600",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-blue-600 mb-3">
            What Leaders Say
          </span>
          <h2
            className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            Trusted by L&amp;D leaders across India
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-7 border border-slate-100 card-hover"
            >
              <Quote size={28} className="text-blue-100 mb-4 fill-blue-100" />

              <p className="text-slate-700 text-base leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${t.color} text-white text-sm font-bold flex items-center justify-center shrink-0`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-slate-900 font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
