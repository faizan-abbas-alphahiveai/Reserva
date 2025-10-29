"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQs", href: "#faqs" },
    { name: "Contact", href: "#contact" },
  ];

  // ✅ Detect current hash in URL
  useEffect(() => {
    const updateHash = () => setActiveHash(window.location.hash || "");
    updateHash(); // run once
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  return (
    <header className="w-full sticky top-0 z-50 bg-white/30 backdrop-blur-md border-b border-white/20 shadow-sm">
      <nav className="flex items-center justify-between max-w-7xl mx-auto px-6 lg:px-10 py-1">
        {/* Logo */}
        <div className="flex items-center">
          <Image
            src="/images/logo.png"
            alt="Rezerva Logo"
            width={120}
            height={40}
            className="object-contain"
          />
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || activeHash === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative text-sm font-medium transition-colors ${
                  isActive
                    ? "text-sky-500 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-sky-500"
                    : "text-gray-800 hover:text-sky-500"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop Right Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <Link
            href="/"
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              pathname === "/login"
                ? "bg-sky-500 text-white"
                : "border border-gray-300 text-gray-700 hover:bg-gray-100"
            }`}
          >
            Login
          </Link>
          <Link
            href="/"
            className={`px-5 py-1.5 rounded-full text-sm font-medium transition ${
              pathname === "/get-started"
                ? "bg-sky-500 text-white"
                : "bg-gradient-to-r from-sky-400 to-sky-500 text-white hover:opacity-90"
            }`}
          >
            Get Started Free
          </Link>
        </div>

        {/* Toggle Button (mobile) */}
        <button
          className="lg:hidden flex items-center p-2 text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Nav */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white/80 backdrop-blur-lg border-t border-gray-200 shadow-sm">
          <div className="flex flex-col items-center space-y-4 py-6">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href || activeHash === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-medium transition ${
                    isActive
                      ? "text-sky-500 underline"
                      : "text-gray-800 hover:text-sky-500"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              );
            })}

            {/* Mobile Right Buttons */}
            <div className="flex flex-col items-center space-y-3 pt-4 w-full px-6">
              <Link
                href="/"
                className={`w-full text-center px-4 py-2 rounded-full text-sm font-medium transition ${
                  pathname === "/login"
                    ? "bg-sky-500 text-white"
                    : "border border-gray-300 text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
              <Link
                href="/"
                className={`w-full text-center px-5 py-2 rounded-full text-sm font-medium transition ${
                  pathname === "/get-started"
                    ? "bg-sky-500 text-white"
                    : "bg-gradient-to-r from-sky-400 to-sky-500 text-white hover:opacity-90"
                }`}
                onClick={() => setIsOpen(false)}
              >
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
