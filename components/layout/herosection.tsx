"use client";

import Image from "next/image";
import { Star } from "lucide-react";

export default function HeroSection() {
  return (
    <>
      <section className="relative bg-white overflow-hidden">
        {/* Background Vector */}
        <div className="absolute -top-20 right-0 w-[800px] sm:w-[1000px] lg:w-[1200px] h-[400px] sm:h-[600px] lg:h-[800px] z-0">
          <Image
            src="/images/hero-vector.png"
            alt="Background Vector"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Bottom Gradient Overlay */}
        <div className="absolute bottom-0 left-0 w-full h-24 sm:h-32 lg:h-40 bg-gradient-to-t from-sky-100 via-sky-50 to-transparent z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16 flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
          {/* Left Content */}
          <div className="flex-1 space-y-6 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-sky-50 text-gray-700 text-xs font-medium">
              <Star size={14} className="fill-sky-500 text-sky-500" />
              <span>Trusted by 500+ Family Hosts Worldwide</span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-snug sm:leading-tight">
              Run Your <span className="text-sky-500">Airbnb</span> <br className="hidden sm:block" />
              Like a Pro Without <br className="hidden sm:block" /> the Stress
            </h1>

            {/* Subtext */}
            <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
              All-in-one platform to sync calendars, manage bookings, track
              finances, and automate messages — built for hosts with 1–10
              properties.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4">
              <a
                href="/"
                className="w-full sm:w-auto px-5 py-2 rounded-full text-white font-medium bg-gradient-to-r from-sky-400 to-sky-500 hover:opacity-90 transition text-center"
              >
                Get Started Free
              </a>
              <a
                href="/"
                className="w-full sm:w-auto px-5 py-2 rounded-full border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition text-center"
              >
                Watch Demo
              </a>
            </div>
          </div>

          {/* Right Side Image Collage */}
          <div className="flex-1 relative w-full max-w-md sm:max-w-lg lg:max-w-none">
            <Image
              src="/images/hero.png"
              alt="Dashboard preview"
              width={600}
              height={500}
              className="w-full h-auto object-cover drop-shadow-lg"
              priority
            />
          </div>
        </div>
      </section>

      {/* Logos Section */}
      <div className="bg-white py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Image
            src="/images/logos.png"
            alt="Trusted by companies"
            width={900}
            height={50}
            className="mx-auto opacity-70 w-full max-w-[600px] sm:max-w-[800px] lg:max-w-[900px]"
          />
        </div>
      </div>
    </>
  );
}
