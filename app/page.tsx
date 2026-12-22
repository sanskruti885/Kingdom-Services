
"use client";

import Image from "next/image";

const services = [
  { number: "01", title: "AI & Agentic AI", description: "Customized AI solutions and intelligent agents that help businesses automate workflows and make better decisions.", color: "from-fuchsia-500 to-purple-600", icon: "✳" },
  { number: "02", title: "Custom Software Development", description: "Scalable web applications and business software designed around your organization's requirements.", color: "from-blue-500 to-indigo-600", icon: "⌘" },
  { number: "03", title: "IoT Solutions", description: "Connected devices, smart monitoring, and real-time data systems for better operational control.", color: "from-emerald-400 to-green-600", icon: "⌁" },
  { number: "04", title: "RPA & Process Automation", description: "Automate repetitive tasks, streamline operations, and improve business productivity.", color: "from-orange-400 to-red-500", icon: "⟳" },
  { number: "05", title: "Legacy Modernization", description: "Modernize outdated applications and migrate existing systems to modern technologies.", color: "from-violet-500 to-purple-700", icon: "↗" },
  { number: "06", title: "Distributed Management Systems", description: "Centralized platforms for managing information, distributed operations, and business processes.", color: "from-cyan-500 to-blue-600", icon: "▦" },
  
  { number: "07", title: "Trading Copilot", description: "Data-driven analytics and decision-support solutions for the Indian stock market.", color: "from-amber-400 to-orange-600", icon: "⌁" },
];

const industries = [
  "Healthcare & Life Sciences",
  "Manufacturing",
  "Education",
  "Financial Services",
  "Retail & E-commerce",
  "Startups & Enterprises",
];

const reasons = [
  ["01", "Customized Approach", "Solutions designed around your requirements."],
  ["02", "Modern Technology", "Using relevant and evolving technologies."],
  ["03", "Business Focus", "Technology aligned with real business objectives."],
  ["04", "Long-Term Support", "Building solutions with future growth in mind."],
];

function HeroAnimation() {
  const nodes = [
    { title: "SOFTWARE", detail: "Custom applications", icon: "▣", color: "bg-purple-100 text-purple-700", position: "left-0 top-[13%]", delay: "0s" },
    { title: "IOT SYSTEMS", detail: "Connected devices", icon: "⌁", color: "bg-blue-100 text-blue-700", position: "right-0 top-[13%]", delay: ".7s" },
    { title: "AUTOMATION", detail: "Smart workflows", icon: "⟳", color: "bg-orange-100 text-orange-700", position: "left-0 bottom-[22%]", delay: "1.4s" },
    { title: "CLOUD", detail: "Connected platforms", icon: "☁", color: "bg-green-100 text-green-700", position: "right-0 bottom-[22%]", delay: "2.1s" },
    { title: "DIGITAL GROWTH", detail: "Business transformation", icon: "↗", color: "bg-pink-100 text-pink-700", position: "left-1/2 bottom-[2%] -translate-x-1/2", delay: "2.8s" },
  ];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[570px]">
      <div className="absolute inset-[15%] rounded-full bg-purple-200/50 blur-[80px] animate-pulse" />
      <div className="absolute inset-[13%] rounded-full border border-dashed border-purple-300/70 animate-[spin_40s_linear_infinite]" />
      <div className="absolute inset-[23%] rounded-full border border-blue-200" />
      <div className="absolute inset-[31%] rounded-full border border-pink-200" />

      <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="brandLine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D946EF" />
            <stop offset="50%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#22C55E" />
          </linearGradient>
        </defs>

        {[
          "M250 250 L105 105",
          "M250 250 L395 105",
          "M250 250 L95 385",
          "M250 250 L405 385",
          "M250 250 L250 450",
          "M105 105 L395 105",
          "M95 385 L405 385",
        ].map((path, i) => (
          <g key={i}>
            <path d={path} stroke="#CBD5E1" strokeWidth="2" fill="none" />
            <path d={path} stroke="url(#brandLine)" strokeWidth="3" strokeDasharray="8 18" fill="none">
              <animate attributeName="stroke-dashoffset" from="0" to="-104" dur={`${3 + i * .3}s`} repeatCount="indefinite" />
            </path>
            <circle r="5" fill={i % 2 === 0 ? "#D946EF" : "#3B82F6"}>
              <animateMotion path={path} dur={`${3.5 + i * .4}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}

        {[[105,105],[395,105],[95,385],[405,385],[250,450]].map(([x,y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="7" fill={["#D946EF","#3B82F6","#F97316","#22C55E","#EC4899"][i]} />
            <circle cx={x} cy={y} r="13" fill="none" stroke={["#D946EF","#3B82F6","#F97316","#22C55E","#EC4899"][i]} opacity=".5">
              <animate attributeName="r" values="9;17;9" dur={`${2 + i * .4}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values=".6;.1;.6" dur={`${2 + i * .4}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
      </svg>

      <div className="absolute left-1/2 top-1/2 z-10 flex h-[32%] w-[32%] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <div className="absolute inset-0 rounded-[30%] bg-gradient-to-br from-fuchsia-200 via-blue-200 to-green-200 blur-xl" />
        <div className="absolute inset-0 rotate-45 rounded-[25%] border border-white bg-white/90 shadow-[0_15px_50px_rgba(99,102,241,.2)]" />
        <div className="relative flex flex-col items-center">
          <Image
            src="/kingdom-services-logo.webp"
            alt="Kingdom Services"
            width={180}
            height={100}
            className="h-auto w-[85%] object-contain"
          />
        </div>
      </div>

      {nodes.map((node) => (
        <div
          key={node.title}
          className={`absolute z-20 flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/95 px-2.5 py-2 shadow-[0_8px_30px_rgba(15,23,42,.09)] backdrop-blur-md sm:gap-3 sm:px-4 sm:py-3 ${node.position}`}
          style={{ animation: "floatBrand 4s ease-in-out infinite", animationDelay: node.delay }}
        >
          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xl sm:h-11 sm:w-11 sm:text-2xl ${node.color}`}>
            {node.icon}
          </div>
          <div>
            <p className="whitespace-nowrap text-[8px] font-extrabold tracking-wider text-slate-800 sm:text-[10px]">{node.title}</p>
            <p className="mt-1 whitespace-nowrap text-[7px] text-slate-500 sm:text-[9px]">{node.detail}</p>
          </div>
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 animate-pulse" />
        </div>
      ))}

      <style jsx>{`
        @keyframes floatBrand {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
      `}</style>
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-purple-50/60 to-blue-50 px-6 py-16 md:py-24">
        <div className="absolute -right-32 top-0 -z-10 h-96 w-96 rounded-full bg-fuchsia-200/30 blur-3xl" />
        <div className="absolute -left-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-purple-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-fuchsia-500" />
              Technology • Innovation • Growth
            </p>

            <h1 className="mt-8 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Building technology that works for your{" "}
              <span className="bg-gradient-to-r from-fuchsia-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                business.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
              Kingdom Services delivers intelligent, customized, and scalable technology solutions that help businesses innovate, modernize, and grow.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="/contact" className="rounded-lg bg-gradient-to-r from-fuchsia-600 to-purple-600 px-7 py-4 font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:shadow-xl">
                Discuss Your Project →
              </a>
              <a href="/services" className="rounded-lg border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-800 transition hover:border-purple-400 hover:bg-purple-50">
                Explore Services
              </a>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-4 border-t border-slate-200 pt-8">
              <div>
                <p className="text-sm font-bold text-purple-700 md:text-base">AI & Automation</p>
                <p className="mt-2 text-xs leading-5 text-slate-500">Intelligent business solutions</p>
              </div>
              <div>
                <p className="text-sm font-bold text-blue-700 md:text-base">Custom Software</p>
                <p className="mt-2 text-xs leading-5 text-slate-500">Technology built around your needs</p>
              </div>
              <div>
                <p className="text-sm font-bold text-emerald-700 md:text-base">Digital Growth</p>
                <p className="mt-2 text-xs leading-5 text-slate-500">Supporting business transformation</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto flex w-full items-center justify-center">
            <HeroAnimation />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 md:grid-cols-2 md:items-center">
        <div>
          <p className="font-bold uppercase tracking-widest text-fuchsia-700">About Kingdom Services</p>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
            Technology is more powerful when it solves real problems.
          </h2>
          <div className="mt-7 h-1.5 w-24 rounded-full bg-gradient-to-r from-fuchsia-500 via-purple-500 to-blue-500" />
        </div>
        <div>
          <p className="leading-8 text-slate-600">
            Kingdom Services is a technology solutions company helping organizations use modern technology to improve their business operations.
          </p>
          <p className="mt-5 leading-8 text-slate-600">
            From customized AI and application development to automation, IoT, and digital growth, we focus on practical solutions aligned with business objectives.
          </p>
          <a href="/about" className="mt-7 inline-block font-bold text-purple-700 transition hover:text-fuchsia-700">
            Discover Our Company →
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="font-bold uppercase tracking-widest text-purple-700">Our Expertise</p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Technology services for modern businesses.
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              We combine technology expertise with business understanding to deliver solutions that make a difference.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article key={service.number} className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-900/10">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${service.color} text-2xl font-bold text-white shadow-lg`}>
                  {service.icon}
                </div>
                <p className="mt-6 text-sm font-bold text-slate-400">{service.number}</p>
                <h3 className="mt-2 text-xl font-bold transition group-hover:text-purple-700">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{service.description}</p>
              </article>
            ))}
          </div>

          <a href="/services" className="mt-10 inline-block rounded-lg bg-gradient-to-r from-purple-700 to-blue-700 px-7 py-4 font-semibold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg">
            View All Services →
          </a>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-blue-700">Industries We Serve</p>
          <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">Technology across industries.</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
            Our solutions can be tailored to the unique needs of different industries and organizations.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, i) => (
            <div key={industry} className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-7 font-semibold text-slate-800 transition duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-lg">
              <span className={`h-3 w-3 rounded-full ${["bg-fuchsia-500", "bg-blue-500", "bg-emerald-500", "bg-orange-500", "bg-purple-500", "bg-pink-500"][i]}`} />
              {industry}
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#25133F] via-[#39205D] to-[#263D70] px-6 py-24 text-white">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-pink-300">Why Kingdom Services</p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              A technology partner focused on your business goals.
            </h2>
            <div className="mt-7 h-1.5 w-24 rounded-full bg-gradient-to-r from-fuchsia-400 to-blue-400" />
          </div>

          <div className="grid gap-7 sm:grid-cols-2">
            {reasons.map(([number, title, description]) => (
              <div key={number} className="border-t border-white/20 pt-5 transition hover:border-pink-300">
                <p className="font-bold text-pink-300">{number}</p>
                <h3 className="mt-3 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-purple-100">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-6 py-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-50 via-white to-blue-50 px-8 py-16 text-center md:px-16">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-fuchsia-200/40 blur-3xl" />
          <div className="relative">
            <p className="font-bold uppercase tracking-widest text-purple-700">Let's Work Together</p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Have a challenge? Let's find the right solution.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
              Connect with Kingdom Services and explore how technology can help your organization move forward.
            </p>
            <a href="/contact" className="mt-8 inline-block rounded-lg bg-gradient-to-r from-fuchsia-600 to-purple-700 px-8 py-4 font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:shadow-xl">
              Contact Our Team →
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}