"use client";

import { BarChart3, Users2, BookOpen, Brain, Target, Shield } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "IIT & IIM Co-Designed Curriculum",
    description:
      "Every program is built alongside India's premier academic institutions and designed for real-world applicability—not just theory.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics Dashboard",
    description:
      "Track learner progress, engagement, skill acquisition, and ROI across your entire organization from one command center.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    icon: Brain,
    title: "Live Expert Mentorship",
    description:
      "1:1 sessions with 500+ industry practitioners across AI/ML, Data Science, Product Management, and Leadership.",
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    icon: Users2,
    title: "Cohort-Based Learning",
    description:
      "Structured cohorts drive collaboration, accountability, and peer learning—pushing completion rates above 94%.",
    color: "text-cyan-600",
    bg: "bg-cyan-50",
  },
  {
    icon: Target,
    title: "Custom Program Design",
    description:
      "Programs tailored to your organization's skill gaps, industry context, and strategic goals—not a generic catalogue.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: Shield,
    title: "Engagement & Retention Engine",
    description:
      "Monthly reviews, adaptive recommendations, and smart nudges that keep learning sticky long after the program ends.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-blue-600 mb-3">
            Platform Features
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight mb-4" style={{ letterSpacing: "-0.02em" }}>
            The operating system for{" "}
            <span className="gradient-text">ambitious L&amp;D teams</span>
          </h2>
          <p className="text-slate-500 text-lg">
            Everything you need to design, deliver, and measure learning programs that
            move the needle—for individuals and the business.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-7 border border-slate-100 card-hover group"
              >
                <div className={`w-11 h-11 rounded-xl ${f.bg} flex items-center justify-center mb-5`}>
                  <Icon size={21} className={f.color} />
                </div>
                <h3 className="text-slate-900 font-semibold text-lg mb-2 leading-snug">
                  {f.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.description}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-blue-700 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white text-xl md:text-2xl font-bold mb-1">
              From curriculum design to ROI reporting
            </h3>
            <p className="text-blue-200 text-sm">
              See every feature live in a personalised demo for your organization.
            </p>
          </div>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="whitespace-nowrap bg-white text-blue-700 font-semibold px-7 py-3.5 rounded-xl hover:bg-blue-50 transition-colors shrink-0"
          >
            Schedule a Demo →
          </a>
        </div>
      </div>
    </section>
  );
}
