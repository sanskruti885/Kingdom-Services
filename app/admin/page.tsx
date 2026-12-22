
const stats = [
  { title: "Total Enquiries", value: "0", note: "Customer enquiries" },
  { title: "Active Services", value: "8", note: "Services displayed" },
  { title: "Projects", value: "3", note: "Project showcases" },
  { title: "Testimonials", value: "0", note: "Client feedback" },
];

const sections = [
  {
    title: "Manage Enquiries",
    description: "View and respond to customer enquiries.",
    href: "/admin/enquiries",
    action: "View Enquiries",
  },
  {
    title: "Manage Services",
    description: "Add, edit, or remove services from your website.",
    href: "/admin/services",
    action: "Manage Services",
  },
  {
    title: "Manage Projects",
    description: "Update project details and case studies.",
    href: "/admin/projects",
    action: "Manage Projects",
  },
  {
    title: "Manage Testimonials",
    description: "Manage customer reviews and feedback.",
    href: "/admin/testimonials",
    action: "Manage Testimonials",
  },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-slate-100 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-semibold uppercase tracking-widest text-blue-700">
              Kingdom Solutions
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[#102C4C] md:text-4xl">
              Owner Dashboard
            </h1>
            <p className="mt-3 text-slate-600">
              Manage your company website from one place.
            </p>
          </div>

          <a
            href="/"
            className="rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
          >
            View Website
          </a>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">
                {stat.title}
              </p>
              <p className="mt-3 text-4xl font-bold text-[#102C4C]">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-slate-500">{stat.note}</p>
            </div>
          ))}
        </div>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-[#102C4C]">
            Website Management
          </h2>
          <p className="mt-2 text-slate-600">
            Choose what you want to manage.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {sections.map((section) => (
              <article
                key={section.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <h3 className="text-xl font-bold text-[#102C4C]">
                  {section.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {section.description}
                </p>
                <a
                  href={section.href}
                  className="mt-6 inline-block rounded-lg bg-[#102C4C] px-5 py-3 font-semibold text-white hover:bg-blue-800"
                >
                  {section.action}
                </a>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-10 rounded-2xl border border-blue-200 bg-blue-50 p-6">
          <h3 className="font-bold text-[#102C4C]">Dashboard status</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            This is the initial dashboard design. The displayed figures are
            placeholders. Login protection, database connections, and
            management functions will be implemented in the next stages.
          </p>
        </div>
      </div>
    </main>
  );
}