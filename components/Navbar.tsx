
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-purple-100 bg-white/95 shadow-sm backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-6">

        {/* COMPANY LOGO */}
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/kingdom-services-logo.webp"
            alt="Kingdom Services"
            width={230}
            height={100}
            priority
            className="h-auto w-[170px] object-contain sm:w-[210px]"
          />
        </Link>

        {/* NAVIGATION LINKS */}
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-2 text-sm font-semibold transition-all duration-300 hover:text-[#B00091] ${
                pathname === link.href
                  ? "text-[#B00091]"
                  : "text-slate-700"
              }`}
            >
              {link.name}

              {pathname === link.href && (
                <span className="absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-[#A50085] to-[#E83EAB]" />
              )}
            </Link>
          ))}
        </div>

        {/* CONTACT BUTTON */}
        <Link
          href="/contact"
          className="rounded-full bg-gradient-to-r from-[#A50085] to-[#C2189B] px-5 py-3 text-xs font-bold text-white shadow-md shadow-pink-200 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-pink-300 sm:px-6 sm:text-sm"
        >
          Get in Touch →
        </Link>

      </nav>
    </header>
  );
}
