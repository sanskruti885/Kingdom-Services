
import Image from "next/image";

const values = [
  {
    number: "01",
    title: "Innovation",
    description: "Exploring smarter ways to solve challenges.",
    color: "bg-fuchsia-100 text-fuchsia-700",
  },
  {
    number: "02",
    title: "Integrity",
    description: "Building relationships through honesty and trust.",
    color: "bg-blue-100 text-blue-700",
  },
  {
    number: "03",
    title: "Quality",
    description: "Delivering solutions with attention to detail.",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    number: "04",
    title: "Collaboration",
    description: "Working closely with clients for shared success.",
    color: "bg-orange-100 text-orange-700",
  },
];

const expertise = [
  ["✳", "Artificial Intelligence", "bg-fuchsia-100 text-fuchsia-700"],
  ["⌁", "IoT Solutions", "bg-blue-100 text-blue-700"],
  ["⟳", "Process Automation", "bg-orange-100 text-orange-700"],
  ["⌘", "Software Development", "bg-purple-100 text-purple-700"],
  ["↗", "Application Modernization", "bg-emerald-100 text-emerald-700"],
  ["▦", "Digital Growth", "bg-pink-100 text-pink-700"],
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-purple-50 to-blue-50 px-6 py-24">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-fuchsia-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-purple-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-fuchsia-500" />
            About Kingdom Services
          </p>

          <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">
            Technology That Moves
            <span className="block bg-gradient-to-r from-fuchsia-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              Businesses Forward.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600">
            We help businesses transform their operations through
            innovative technology, intelligent automation, and
            customized digital solutions.
          </p>

          <a
            href="#our-story"
            className="mt-9 inline-flex rounded-lg bg-gradient-to-r from-fuchsia-600 to-purple-700 px-8 py-4 font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:shadow-xl"
          >
            Discover Our Story →
          </a>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section id="our-story" className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

          <div>
            <p className="font-bold uppercase tracking-widest text-purple-700">
              Who We Are
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              Your Technology Partner for Digital Growth.
            </h2>

            <div className="mt-7 h-1.5 w-24 rounded-full bg-gradient-to-r from-fuchsia-500 via-purple-500 to-blue-500" />

            <p className="mt-7 leading-8 text-slate-600">
              Kingdom Services is a technology-focused company
              committed to helping organizations solve business
              challenges through practical and innovative
              digital solutions.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              Our areas of expertise include Artificial Intelligence,
              IoT, process automation, software development,
              application modernization, and digital growth.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-50 via-white to-blue-50 p-7 md:p-10">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-fuchsia-200/40 blur-3xl" />

            <div className="relative">
              <p className="mb-7 text-sm font-bold uppercase tracking-widest text-purple-700">
                Our Areas of Expertise
              </p>

              <div className="grid grid-cols-2 gap-4">
                {expertise.map(([icon, title, color]) => (
                  <div
                    key={title}
                    className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${color}`}>
                      {icon}
                    </div>
                    <p className="mt-4 text-sm font-bold leading-6 text-slate-800">
                      {title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FOUNDER */}
      <section className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <p className="font-bold uppercase tracking-widest text-purple-700">
              Leadership
            </p>

            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Meet Our Founder
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
              The vision and leadership behind Kingdom Services.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl md:grid-cols-2">

            {/* FOUNDER PHOTOGRAPH */}
            <div className="relative min-h-[450px] overflow-hidden bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 md:min-h-[600px]">
              <Image
                src="/founder-photo.webp"
                alt="Dr. Trupti Jundale, Founder of Kingdom Services"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/70 to-transparent p-8 pt-24">
                <p className="text-sm font-semibold uppercase tracking-widest text-pink-200">
                  Founder & Leadership
                </p>
                <p className="mt-2 text-2xl font-bold text-white">
                  Dr. Trupti Jundale
                </p>
              </div>
            </div>

            {/* FOUNDER DETAILS */}
            <div className="flex flex-col justify-center p-8 md:p-12">

              <p className="font-bold uppercase tracking-widest text-fuchsia-700">
                Founder
              </p>

              <h3 className="mt-4 text-3xl font-extrabold md:text-4xl">
                Dr. Trupti Jundale
              </h3>

              <p className="mt-4 text-base font-semibold text-slate-500">
                M.Sc. Computer Science | Ph.D.
              </p>

              <div className="my-7 h-1.5 w-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-blue-500" />

              <p className="leading-8 text-slate-600">
                Dr. Trupti Jundale is the founder of Kingdom Services.
                With an academic background in Computer Science,
                she leads the company's vision of bringing technology
                and innovation together to address real-world
                business challenges.
              </p>

              <p className="mt-5 leading-8 text-slate-600">
                Her vision is to build meaningful technology
                solutions that help businesses grow, adapt, and
                succeed in a changing digital world.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-800">
                  M.Sc. Computer Science
                </span>
                <span className="rounded-full bg-pink-50 px-4 py-2 text-sm font-semibold text-pink-800">
                  Ph.D.
                </span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-blue-700">
              Our Purpose
            </p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Mission & Vision
            </h2>
          </div>

          <div className="grid gap-7 md:grid-cols-2">

            <div className="relative overflow-hidden rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-50 to-pink-50 p-9 md:p-12">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-fuchsia-200/40 blur-3xl" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-purple-600 text-2xl text-white">
                  ◎
                </div>

                <h3 className="mt-7 text-2xl font-extrabold text-purple-900">
                  Our Mission
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  To deliver reliable, innovative, and customized
                  technology solutions that help businesses
                  improve efficiency and achieve sustainable growth.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-emerald-50 p-9 md:p-12">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-200/40 blur-3xl" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-emerald-500 text-2xl text-white">
                  ↗
                </div>

                <h3 className="mt-7 text-2xl font-extrabold text-blue-900">
                  Our Vision
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  To become a trusted technology partner for
                  organizations in India and across the world,
                  enabling progress through intelligent innovation.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-purple-700">
              What Guides Us
            </p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Our Core Values
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.number}
                className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl"
              >
                <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl font-bold ${value.color}`}>
                  {value.number}
                </span>

                <h3 className="mt-6 text-xl font-bold transition group-hover:text-purple-700">
                  {value.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {value.description}
                </p>
              </div>
            ))}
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
              Let's Connect
            </p>

            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
              Let's Build Something Meaningful.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-8 text-purple-100">
              Have a business challenge or an idea?
              Let's explore how technology can help.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-block rounded-lg bg-white px-8 py-4 font-bold text-purple-800 shadow-lg transition hover:-translate-y-1 hover:bg-purple-50"
            >
              Contact Us →
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
