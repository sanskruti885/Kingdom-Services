
const projects = [
  {
    number: "01",
    category: "Enterprise Solutions",
    title: "Distributed Management System",
    description:
      "A centralized management solution designed to help organizations coordinate distributed operations, manage information, and improve operational visibility.",
    technologies: ["Custom Software", "Database Systems", "Dashboards"],
    status: "Enterprise Solution",
    color: "from-fuchsia-500 to-purple-700",
    icon: "▦",
  },
  {
    number: "02",
    category: "Financial Technology",
    title: "Trading Copilot",
    description:
      "A data-driven stock market analysis and decision-support concept designed to help users explore Indian market trends and evaluate investment opportunities.",
    technologies: ["AI & Analytics", "Market Data", "Data Visualization"],
    status: "Technology Product",
    color: "from-blue-500 to-indigo-700",
    icon: "↗",
  },
  {
    number: "03",
    category: "Artificial Intelligence",
    title: "Customized AI & Automation",
    description:
      "Intelligent business workflows and customized AI agents designed around organizational requirements to reduce repetitive work and support better decisions.",
    technologies: ["Agentic AI", "Workflow Automation", "API Integration"],
    status: "Custom Solutions",
    color: "from-orange-400 to-rose-600",
    icon: "✳",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-purple-50 to-blue-50 px-6 py-24">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-fuchsia-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-purple-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-fuchsia-500" />
            Our Work
          </p>

          <h1 className="mt-8 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">
            Technology in action.
            <span className="block bg-gradient-to-r from-fuchsia-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              Solutions with purpose.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
            Explore examples of the technology solutions and capabilities
            Kingdom Services brings to business challenges.
          </p>

          <a
            href="#projects"
            className="mt-9 inline-flex rounded-lg bg-gradient-to-r from-fuchsia-600 to-purple-700 px-8 py-4 font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:shadow-xl"
          >
            Explore Our Work →
          </a>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">
            <p className="font-bold uppercase tracking-widest text-purple-700">
              Projects & Capabilities
            </p>

            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Turning business challenges into technology solutions.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Every organization has different needs. We focus on
              understanding those needs and developing solutions around them.
            </p>
          </div>

          <div className="mt-14 space-y-8">
            {projects.map((project) => (
              <article
                key={project.number}
                className="group grid overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-900/10 md:grid-cols-[280px_1fr]"
              >

                {/* PROJECT VISUAL */}
                <div className={`relative flex min-h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br ${project.color} p-10 text-white md:min-h-[320px]`}>
                  <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/20" />
                  <div className="absolute -bottom-16 -left-12 h-56 w-56 rounded-full border border-white/20" />
                  <div className="absolute inset-8 rounded-2xl border border-white/20" />

                  <div className="relative text-center">
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl border border-white/30 bg-white/15 text-5xl backdrop-blur-md transition duration-300 group-hover:scale-110">
                      {project.icon}
                    </div>
                    <p className="mt-6 text-sm font-bold tracking-[0.3em] text-white/80">
                      PROJECT {project.number}
                    </p>
                  </div>
                </div>

                {/* PROJECT DETAILS */}
                <div className="flex flex-col justify-center p-8 md:p-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-purple-700">
                      {project.category}
                    </span>
                    <span className="rounded-full border border-purple-100 bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-800">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-extrabold md:text-3xl transition group-hover:text-purple-700">
                    {project.title}
                  </h3>

                  <p className="mt-5 max-w-3xl leading-8 text-slate-600">
                    {project.description}
                  </p>

                  <div className="mt-7 border-t border-slate-100 pt-6">
                    <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                      Technologies & Capabilities
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-purple-200 hover:bg-purple-50"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* PROJECT APPROACH */}
      <section className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 md:grid-cols-2">

            <div>
              <p className="font-bold uppercase tracking-widest text-blue-700">
                Our Approach
              </p>

              <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
                Every solution begins with understanding the challenge.
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                We focus on understanding business requirements,
                identifying suitable technologies, and designing
                solutions around organizational needs.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                ["01", "Understand", "Understand the business challenge.", "bg-fuchsia-100 text-fuchsia-700"],
                ["02", "Design", "Plan an appropriate solution.", "bg-blue-100 text-blue-700"],
                ["03", "Develop", "Build around your requirements.", "bg-orange-100 text-orange-700"],
                ["04", "Evolve", "Support future improvements.", "bg-emerald-100 text-emerald-700"],
              ].map(([number, title, description, color]) => (
                <div
                  key={number}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-bold ${color}`}>
                    {number}
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#352052] via-[#512A78] to-[#304C87] px-8 py-16 text-center text-white md:px-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-fuchsia-400/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />

          <div className="relative">
            <p className="font-bold uppercase tracking-widest text-pink-300">
              Have an Idea?
            </p>

            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Let's Build Something Together.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-purple-100">
              Let's discuss your requirements and explore how
              Kingdom Services can help bring your vision to life.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-block rounded-lg bg-white px-8 py-4 font-bold text-purple-800 shadow-lg transition hover:-translate-y-1 hover:bg-purple-50"
            >
              Discuss Your Project →
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
