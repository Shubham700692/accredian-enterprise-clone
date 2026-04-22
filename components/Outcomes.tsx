"use client";

import { useEffect, useRef, useState } from "react";
import { TrendingUp, CheckCircle, Zap, Globe } from "lucide-react";

const outcomes = [
  { value: 40, suffix: "%", label: "avg. improvement in team velocity", icon: TrendingUp },
  { value: 94, suffix: "%", label: "cohort completion rate", icon: CheckCircle },
  { value: 500, suffix: "+", label: "expert mentors on the platform", icon: Zap },
  { value: 300, suffix: "+", label: "enterprise teams onboarded", icon: Globe },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = value / 50;
          const timer = setInterval(() => {
            start += step;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 28);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const steps = [
  {
    num: "01",
    title: "Discovery Workshop",
    desc: "We map your team's current skills, business goals, and learning gaps through structured sessions with your L&D leaders.",
  },
  {
    num: "02",
    title: "Custom Program Design",
    desc: "Our academic team co-designs a curriculum aligned to your industry, roles, and strategic outcomes—not a generic catalogue.",
  },
  {
    num: "03",
    title: "Cohort Launch & Delivery",
    desc: "Learners begin in structured cohorts with live sessions, mentorship, and peer learning built in from day one.",
  },
  {
    num: "04",
    title: "Analytics & Iteration",
    desc: "Real-time dashboards show progress, engagement, and skill acquisition. We iterate based on data—every sprint.",
  },
];

export default function Outcomes() {
  return (
    <section id="outcomes" className="py-20 md:py-28" style={{ background: "#0a1628" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-blue-400 mb-3">
            Measurable Results
          </span>
          <h2
            className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4"
            style={{ letterSpacing: "-0.02em" }}
          >
            Numbers that actually matter
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            We obsess over outcomes, not just enrollments. Here&apos;s what our enterprise
            clients report after 6 months.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {outcomes.map(({ value, suffix, label, icon: Icon }) => (
            <div
              key={label}
              className="rounded-2xl p-7 text-center"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div className="w-11 h-11 rounded-xl bg-blue-600/20 border border-blue-500/20 flex items-center justify-center text-blue-400 mx-auto mb-5">
                <Icon size={20} />
              </div>
              <p className="text-4xl font-extrabold text-white mb-1">
                <Counter value={value} suffix={suffix} />
              </p>
              <p className="text-slate-400 text-sm">{label}</p>
            </div>
          ))}
        </div>

        {/* How it works */}
        <div className="mb-4">
          <span className="text-xs font-semibold tracking-widest uppercase text-blue-400">
            How It Works
          </span>
          <h3
            className="text-2xl md:text-3xl font-bold text-white mt-2 mb-10"
            style={{ letterSpacing: "-0.02em" }}
          >
            From conversation to completion — in 4 steps
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl p-6"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <p
                className="text-5xl font-extrabold mb-4"
                style={{ color: "rgba(96,165,250,0.3)" }}
              >
                {step.num}
              </p>
              <h4 className="text-white font-semibold text-base mb-2">{step.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
