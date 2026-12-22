
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-white via-purple-50 to-pink-50 px-6 py-14 text-slate-800">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

        {/* Company */}
        <div>
          <h2 className="text-2xl font-extrabold tracking-wide">
            <span className="bg-gradient-to-r from-fuchsia-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              KINGDOM SERVICES
            </span>
          </h2>

          <p className="mt-4 max-w-sm leading-7 text-slate-600">
            Practical technology solutions for businesses ready to innovate,
            modernize, and grow.
          </p>

          <div className="mt-5">
            <p className="font-semibold text-slate-800">Support</p>
            <a
              href="mailto:support@kingdom.solutions.in"
              className="mt-2 inline-block text-purple-700 transition hover:text-fuchsia-600"
            >
              support@kingdom.solutions.in
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-slate-900">Quick Links</h3>

          <div className="mt-4 flex flex-col gap-3 text-slate-600">
            <Link href="/" className="transition hover:text-fuchsia-600">Home</Link>
            <Link href="/about" className="transition hover:text-fuchsia-600">About Us</Link>
            <Link href="/services" className="transition hover:text-fuchsia-600">Services</Link>
            <Link href="/projects" className="transition hover:text-fuchsia-600">Projects</Link>
            <Link href="/contact" className="transition hover:text-fuchsia-600">Contact</Link>
          </div>
        </div>

        {/* Expertise */}
        <div>
          <h3 className="font-bold text-slate-900">Our Expertise</h3>

          <ul className="mt-4 space-y-3 text-slate-600">
            <li>AI & Agentic AI</li>
            <li>Custom Software Development</li>
            <li>IoT & Automation</li>
            <li>Legacy Modernization</li>
        
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="mx-auto mt-12 max-w-7xl border-t border-purple-200 pt-6 text-sm text-slate-500">
       © 2026 Kingdom Services. All rights reserved.
      </div>
    </footer>
  );
}
