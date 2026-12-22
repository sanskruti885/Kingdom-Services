
const services = [
  {
    number: "01",
    title: "AI & Agentic AI Solutions",
    description: "Build intelligent business solutions using AI agents, automation, and advanced AI technologies to improve decision-making and productivity.",
    features: ["Custom AI agents", "AI-powered workflows", "Business intelligence"],
    color: "from-fuchsia-500 to-purple-600",
    icon: "✳",
  },
  {
    number: "02",
    title: "Custom Application Development",
    description: "Transform business requirements into scalable, secure, and user-friendly web and software applications.",
    features: ["Web applications", "Business applications", "API development"],
    color: "from-blue-500 to-indigo-600",
    icon: "⌘",
  },
  {
    number: "03",
    title: "Internet of Things (IoT)",
    description: "Connect devices, collect real-time data, and create smart systems that improve monitoring and operational efficiency.",
    features: ["Smart monitoring", "Device integration", "Real-time dashboards"],
    color: "from-emerald-400 to-green-600",
    icon: "⌁",
  },
  {
    number: "04",
    title: "RPA & Process Automation",
    description: "Automate repetitive business processes to reduce manual work, improve accuracy, and save valuable time.",
    features: ["Workflow automation", "Data processing", "Process optimization"],
    color: "from-orange-400 to-red-500",
    icon: "⟳",
  },
  {
    number: "05",
    title: "Legacy Application Modernization",
    description: "Upgrade outdated software systems with modern technologies, improved performance, and better user experiences.",
    features: ["System migration", "Application upgrades", "Modern architecture"],
    color: "from-violet-500 to-purple-700",
    icon: "↗",
  },
  {
    number: "06",
    title: "Distributed Management Systems",
    description: "Develop centralized platforms that help organizations coordinate operations, manage information, and monitor distributed activities.",
    features: ["Centralized management", "Operational dashboards", "Data integration"],
    color: "from-cyan-500 to-blue-600",
    icon: "▦",
  },
 
  {
    number: "07",
    title: "Trading Copilot",
    description: "Explore data-driven tools and analytics designed to support informed decision-making in the Indian stock market.",
    features: ["Market insights", "Stock analysis", "Decision-support tools"],
    color: "from-amber-400 to-orange-600",
    icon: "⌁",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-purple-50 to-blue-50 px-6 py-24">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-fuchsia-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-purple-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-fuchsia-500" />
            What We Do
          </p>

          <h1 className="mt-7 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">
            Technology solutions built around your{" "}
            <span className="bg-gradient-to-r from-fuchsia-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              business.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
            From intelligent automation to custom software, Kingdom Services
            helps organizations solve complex challenges and move forward
            with confidence.
          </p>

          <a
            href="#services"
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-fuchsia-600 to-purple-700 px-7 py-4 font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:shadow-xl"
          >
            Explore Our Services <span>↓</span>
          </a>

          <div className="mt-16 grid max-w-3xl grid-cols-2 gap-6 border-t border-purple-200 pt-8 sm:grid-cols-4">
            {[
              ["01", "AI & Innovation"],
              ["02", "Development"],
              ["03", "Automation"],
              ["04", "Digital Growth"],
            ].map(([number, label]) => (
              <div key={number}>
                <p className="text-sm font-bold text-purple-700">{number}</p>
                <p className="mt-2 text-sm font-semibold text-slate-700">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section id="services" className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="font-bold uppercase tracking-widest text-purple-700">
              Our Expertise
            </p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Services that create real business value.
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              We combine technology, engineering, and business understanding
              to deliver solutions that fit your organization's needs.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.number}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-900/10"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-purple-100/60 blur-2xl transition group-hover:bg-fuchsia-100" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${service.color} text-2xl font-bold text-white shadow-lg`}>
                      {service.icon}
                    </div>
                    <span className="text-4xl font-extrabold text-slate-100 transition group-hover:text-purple-100">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-2xl font-bold transition group-hover:text-purple-700">
                    {service.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {service.description}
                  </p>

                  <div className="mt-7 border-t border-slate-100 pt-6">
                    <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                      What We Offer
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="rounded-full border border-purple-100 bg-purple-50 px-4 py-2 text-xs font-medium text-purple-800"
                        >
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="font-bold uppercase tracking-widest text-blue-700">
                Our Approach
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
                The right technology starts with understanding your needs.
              </h2>
              <p className="mt-6 leading-8 text-slate-600">
                Every organization has different challenges. We focus on
                understanding requirements and identifying suitable
                technology solutions that align with business objectives.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                ["01", "Understand", "Learn about your business and requirements.", "bg-fuchsia-100 text-fuchsia-700"],
                ["02", "Plan", "Identify an appropriate technology approach.", "bg-blue-100 text-blue-700"],
                ["03", "Develop", "Build solutions around your requirements.", "bg-emerald-100 text-emerald-700"],
                ["04", "Improve", "Support future improvements and growth.", "bg-orange-100 text-orange-700"],
              ].map(([number, title, description, color]) => (
                <div key={number} className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                  <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-bold ${color}`}>
                    {number}
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#352052] via-[#512A78] to-[#304C87] px-8 py-16 text-center text-white md:px-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-fuchsia-400/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />

          <div className="relative">
            <p className="font-bold uppercase tracking-widest text-pink-300">
              Let's Work Together
            </p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Have a business challenge to solve?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-purple-100">
              Let's discuss how the right technology can help your
              organization work smarter and grow.
            </p>
            <a
              href="/contact"
              className="mt-8 inline-block rounded-lg bg-white px-8 py-4 font-bold text-purple-800 shadow-lg transition hover:-translate-y-1 hover:bg-purple-50"
            >
              Talk to Our Team →
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
