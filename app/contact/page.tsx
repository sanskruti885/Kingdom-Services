
"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-purple-50 to-blue-50 px-6 py-24">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-fuchsia-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-purple-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-fuchsia-500" />
            Contact Kingdom Services
          </p>

          <h1 className="mt-8 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">
            Let's discuss your
            <span className="block bg-gradient-to-r from-fuchsia-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              next big idea.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
            Tell us about your business requirements. Let's explore
            the right technology solution for your organization.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 md:grid-cols-[0.8fr_1.2fr]">

        {/* CONTACT INFORMATION */}
        <div>
          <p className="font-bold uppercase tracking-widest text-purple-700">
            Get in Touch
          </p>

          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            Start a conversation with us.
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Whether you need custom software, AI solutions,
            automation, IoT, or digital growth services,
            we're ready to understand your goals.
          </p>

          <div className="mt-10 space-y-5">

            <div className="flex gap-5 rounded-2xl border border-purple-100 bg-purple-50/60 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-xl text-purple-700">
                ◈
              </div>
              <div>
                <h3 className="font-bold">Company</h3>
                <p className="mt-1 text-slate-600">Kingdom Services</p>
              </div>
            </div>

            <div className="flex gap-5 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-xl text-blue-700">
                ✉
              </div>
              <div>
                <h3 className="font-bold">Email</h3>
                <p className="mt-1 break-all text-slate-600">
                  support@kingdom.solutions.in
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  Temporary placeholder — replace with your business email.
                </p>
              </div>
            </div>

            <div className="flex gap-5 rounded-2xl border border-orange-100 bg-orange-50/60 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-xl text-orange-700">
                ◎
              </div>
              <div>
                <h3 className="font-bold">Location</h3>
                <p className="mt-1 text-slate-600">
                  India | Serving clients worldwide
                </p>
              </div>
            </div>

          </div>

          <div className="mt-10 rounded-2xl bg-gradient-to-br from-[#352052] to-[#304C87] p-7 text-white">
            <p className="text-sm font-bold uppercase tracking-widest text-pink-200">
              Let's Collaborate
            </p>
            <h3 className="mt-3 text-2xl font-bold">
              Have an idea in mind?
            </h3>
            <p className="mt-3 text-sm leading-7 text-purple-100">
              Share your requirements with us and let's explore
              how technology can help your business.
            </p>
          </div>
        </div>

        {/* ENQUIRY FORM */}
        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-purple-900/5 md:p-10">

          <div>
            <p className="font-bold uppercase tracking-widest text-purple-700">
              Send Us a Message
            </p>
            <h2 className="mt-3 text-3xl font-extrabold">
              Send an Enquiry
            </h2>
            <p className="mt-3 leading-7 text-slate-500">
              Fill in your details and tell us how we can help.
            </p>
          </div>

          {submitted ? (
            <div className="mt-9 rounded-2xl border border-emerald-200 bg-emerald-50 p-7 text-emerald-900">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-2xl">
                ✓
              </div>
              <h3 className="mt-5 text-xl font-bold">
                Form submitted successfully!
              </h3>
              <p className="mt-3 text-sm leading-7">
                This is currently a frontend demonstration. Your enquiry
                has not been sent or saved yet. We'll connect it to the
                backend later.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-5 font-bold text-emerald-800 underline underline-offset-4"
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-9 space-y-6">

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition placeholder:text-slate-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Business Email
                </label>
                <input
                  required
                  type="email"
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition placeholder:text-slate-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Company Name
                </label>
                <input
                  type="text"
                  placeholder="Your company"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition placeholder:text-slate-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Service Required
                </label>
                <select
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
                >
                  <option value="" disabled>Select a service</option>
                  <option>AI & Agentic AI Solutions</option>
                  <option>Custom Application Development</option>
                  <option>IoT Solutions</option>
                  <option>RPA & Process Automation</option>
                  <option>Legacy Application Modernization</option>
                  <option>Distributed Management Systems</option>
                  
                  <option>Trading Copilot</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Tell Us About Your Project
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Describe your requirements..."
                  className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition placeholder:text-slate-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-700 px-6 py-4 font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:shadow-xl"
              >
                Submit Enquiry →
              </button>

              <p className="text-center text-xs text-slate-400">
                Your enquiry form is currently a frontend demonstration.
              </p>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
