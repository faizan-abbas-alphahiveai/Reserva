"use client";

import Image from "next/image";

export default function FreeTrialSection() {
  return (
    <section className="bg-[#06728F] text-white py-16 px-6 text-center">
      {/* Top Tag */}
      <div className="mb-4">
        <span className="text-sm bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full">
          Simplify Your Hosting
        </span>
      </div>

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Ready to Automate Your Rezerva Management?
      </h2>
      <p className="text-white/80 max-w-2xl mx-auto mb-12">
        Save time, prevent double bookings, and keep your finances clear — all
        in one platform made for small family-run hosts.
      </p>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 max-w-4xl mx-auto">
        {/* Item 1 */}
        <div className="bg-white/20 backdrop-blur-md border border-[#00B8E9] rounded-2xl p-6 flex items-center gap-2 text-left">
          <Image
            src="/images/t1.png"
            width={60}
            height={60}
            alt="Engaged Learners"
          />
          <div>
            <p className="text-2xl font-bold">2.5M+</p>
            <p className="text-white/80">Engaged Learners</p>
          </div>
        </div>

        {/* Item 2 */}
        <div className="bg-white/20 backdrop-blur-md border border-[#00B8E9] rounded-2xl p-6 flex items-center gap-2 text-left">
          <Image
            src="/images/t2.png"
            width={60}
            height={60}
            alt="Courses Available"
          />
          <div>
            <p className="text-2xl font-bold">5K+</p>
            <p className="text-white/80">Courses Available</p>
          </div>
        </div>

        {/* Item 3 */}
        <div className="bg-white/20 backdrop-blur-md border border-[#00B8E9] rounded-2xl p-6 flex items-center gap-2 text-left">
          <Image
            src="/images/t3.png"
            width={60}
            height={60}
            alt="Expert Mentors"
          />
          <div>
            <p className="text-2xl font-bold">800+</p>
            <p className="text-white/80">Expert Mentors</p>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <button className="bg-white text-black font-medium px-6 py-3 rounded-full shadow hover:bg-gray-100 transition">
        Start Your Free Trial
      </button>
    </section>
  );
}
