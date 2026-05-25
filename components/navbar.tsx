"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Campaigns", href: "#campaigns" },
  { label: "Impact", href: "#impact" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#fff8ee]/90 backdrop-blur-md border-b border-orange-100">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-20 text-sm sm:text-base">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-orange-500">
            CharanVandan
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-gray-700 hover:text-orange-500 transition font-medium"
              >
                {item.label}
              </a>
            ))}

            <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full transition active:scale-95">
              Donate Now
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-700 active:scale-95"
          >
            <Menu size={28} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#fff8ee] border-t border-orange-100">
          <div className="flex flex-col px-4 py-4 space-y-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-gray-700 hover:text-orange-500 transition font-medium"
              >
                {item.label}
              </a>
            ))}

            <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full transition active:scale-95">
              Donate Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
