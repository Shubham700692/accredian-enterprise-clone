"use client";

const partners = [
  { name: "IIT Roorkee", short: "IITR", color: "#1e3a8a" },
  { name: "IIT Bombay", short: "IITB", color: "#1e3a8a" },
  { name: "IIM Ahmedabad", short: "IIMA", color: "#991b1b" },
  { name: "IIM Calcutta", short: "IIMC", color: "#991b1b" },
  { name: "SP Jain", short: "SPJ", color: "#065f46" },
  { name: "XLRI", short: "XL", color: "#7c2d12" },
  { name: "ISB", short: "ISB", color: "#1e3a8a" },
  { name: "IMT Ghaziabad", short: "IMT", color: "#064e3b" },
];

const corporatePartners = [
  "Google",
  "Microsoft",
  "Amazon",
  "IBM",
  "Salesforce",
  "Oracle",
  "SAP",
  "Adobe",
];

export default function Partners() {
  return (
    <section id="partners" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-blue-600 mb-3">
            Academic & Industry Partners
          </span>
          <h2
            className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            Credentials backed by institutions that matter
          </h2>
          <p className="text-slate-500 mt-3 max-w-lg mx-auto">
            Every Accredian Enterprise program carries the credential of India&apos;s most
            prestigious academic and technology institutions.
          </p>
        </div>

        {/* Academic partners */}
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-6 text-center">
            Academic Institutions
          </p>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {partners.map((p) => (
              <div
                key={p.name}
                className="flex flex-col items-center gap-2 group"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-sm shadow-sm group-hover:scale-105 transition-transform"
                  style={{ background: p.color }}
                >
                  {p.short}
                </div>
                <span className="text-slate-500 text-xs text-center leading-tight">
                  {p.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-100 mb-12" />

        {/* Corporate partners */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-6 text-center">
            Technology Partners &amp; Certifiers
          </p>
          <div className="flex flex-wrap justify-center gap-5">
            {corporatePartners.map((name) => (
              <div
                key={name}
                className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-500 font-semibold text-sm hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 transition-all cursor-default"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
