"use client";

import Image from "next/image";

export default function PricingSection() {
  return (
   <section id="pricing" className="relative bg-white overflow-hidden py-20">
  {/* Heading + Description */}
  <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
      Honest Pricing Made for You
    </h2>
    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
      Pick the plan that fits your needs — no hidden costs, just full value.
    </p>
  </div>

  {/* Cards with background */}
  <div className="relative mt-16">
    {/* Background Vector (only behind cards) */}
    <div className="absolute inset-0 z-5">
      <Image
        src="/images/price-vector.png"
        alt="Background Vector"
        fill
        priority
        className="object-cover opacity-80"
      />
    </div>

    {/* Pricing Cards */}
    <div className="relative z-10 flex flex-col md:flex-row justify-center items-center gap-8 px-6 lg:px-6">
        {/* Basic Plan */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 w-full md:w-auto max-w-sm text-left transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
          <h3 className="text-sm font-semibold uppercase text-[#53CFF0] mb-8">
            Basic Plan
          </h3>
          <h2 className="text-4xl font-bold text-gray-900">
            $0{" "}
            <span className="text-base font-normal text-gray-500">Per month</span>
          </h2>
          <p className="text-gray-600 mt-4 mb-6 text-sm leading-relaxed">
            Joy horrible moreover man feelings own shy. Request norland neither
            mistake for yet. Between the for morning assured.
          </p>
          <div className="border-t border-gray-200 my-6" />
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-center gap-2">
              <Image src="/images/p1.png" alt="Check" width={16} height={16} />
              Customer Support
            </li>
            <li className="flex items-center gap-2">
              <Image src="/images/p1.png" alt="Check" width={16} height={16} />
              Free User Account
            </li>
            <li className="flex items-center gap-2 text-gray-400">
              <Image src="/images/p2.png" alt="Cross" width={16} height={16} />
              Monthly Reports
            </li>
            <li className="flex items-center gap-2 text-gray-400">
              <Image src="/images/p2.png" alt="Cross" width={16} height={16} />
              Multiple Devices
            </li>
          </ul>
          <button className="mt-8 w-full px-6 py-3 rounded-full text-gray-700 font-medium bg-white border border-gray-300 hover:bg-gray-50 transition">
            Join for Free
          </button>
        </div>

        {/* Premium Plan */}
        <div className="relative bg-gradient-to-b from-[#53CFF0] to-[#00B8E9] rounded-2xl shadow-lg p-8 w-full md:w-auto max-w-sm text-left transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
          {/* Best Choice Badge */}
          <div className="absolute -top-4 -right-6 bg-black text-white text-xs font-medium px-6 py-3 rounded-full shadow">
            Best choice
          </div>

          <h3 className="text-sm font-semibold uppercase text-white mb-8">
            Premium Plan
          </h3>
          <h2 className="text-4xl font-bold text-white">
            $49{" "}
            <span className="text-base font-normal text-white">Per month</span>
          </h2>
          <p className="text-white mt-4 mb-6 text-sm leading-relaxed">
            On even feet time have an no at. Relation so in confined smallest
            children unpacked delicate. Why sir end believe.
          </p>
          <div className="border-t border-white my-6" />
          <ul className="space-y-3 text-white">
            <li className="flex items-center gap-2">
              <Image src="/images/p3.png" alt="Check" width={16} height={16} />
              Customer Support
            </li>
            <li className="flex items-center gap-2">
              <Image src="/images/p3.png" alt="Check" width={16} height={16} />
              Upto 10 Users
            </li>
            <li className="flex items-center gap-2">
              <Image src="/images/p3.png" alt="Check" width={16} height={16} />
              Monthly Reports
            </li>
            <li className="flex items-center gap-2">
              <Image src="/images/p3.png" alt="Check" width={16} height={16} />
              Multiple Devices Supported
            </li>
          </ul>
          <button className="mt-8 w-full px-6 py-3 rounded-full text-gray-700 font-medium bg-white hover:bg-gray-50 transition">
            Get the Premium
          </button>
        </div>
      </div>
      </div>
    </section>
  );
}
