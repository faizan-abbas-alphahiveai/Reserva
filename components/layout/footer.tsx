// components/Footer.tsx
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const navigation = [
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "FAQs", href: "#faqs" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#050014] text-gray-300 px-6 py-10 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Section */}
        <div className="flex flex-col items-center gap-6 md:flex-col md:items-center md:justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="Rezerva Logo"
              width={150}
              height={50}
              className="object-contain"
            />
          </div>

          {/* Navigation */}
          <nav className="w-full md:w-auto">
            <ul className="flex flex-wrap justify-center gap-6 text-sm md:justify-start">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="transition hover:text-cyan-400"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700" />

        {/* Bottom Section */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {/* Subscribe Form */}
          <form className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:gap-2 md:max-w-md">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-md border border-gray-600 bg-transparent px-3 py-2 text-sm text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none"
              required
            />
            <button
              type="submit"
              className="rounded-md bg-cyan-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-cyan-600"
            >
              Subscribe
            </button>
          </form>

          {/* Copyright */}
          <p className="text-xs text-gray-500 text-center md:text-right">
            © {new Date().getFullYear()} Rezerva. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
