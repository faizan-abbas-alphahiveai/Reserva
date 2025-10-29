"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "John Parker",
    role: "Host, Company",
    avatar: "/images/person1.png",
    rating: 4,
    title: "Seamless Booking",
    text: "I can now connect all my booking channels in one dashboard. No more double bookings or missed reservations!",
    date: "21.05.2024",
  },
  {
    id: 2,
    name: "Harry Maguire",
    role: "CEO, company",
    avatar: "/images/person2.png",
    rating: 5,
    title: "Top-Notch Quality",
    text: "Rezerva made managing my Airbnb listings effortless. The unified calendar and messaging features saved me hours every week!",
    date: "21.05.2024",
  },
  {
    id: 3,
    name: "Ashley Cook",
    role: "CMO, company",
    avatar: "/images/person1.png",
    rating: 4,
    title: "Freelancer’s Ally",
    text: "The financial dashboard gave me clear insights into income and expenses. I finally feel in control of my business!",
    date: "21.05.2024",
  },
  {
    id: 4,
    name: "Tom Hardy",
    role: "Founder, Startup",
    avatar: "/images/person2.png",
    rating: 5,
    title: "Time Saver",
    text: "Managing multiple accounts is now so easy. It feels like I have a personal assistant!",
    date: "21.05.2024",
  },
  {
    id: 5,
    name: "Emma Stone",
    role: "Designer",
    avatar: "/images/person1.png",
    rating: 5,
    title: "Game Changer",
    text: "This tool is a complete game changer for freelancers like me. I can finally focus on my work instead of admin tasks.",
    date: "21.05.2024",
  },
  {
    id: 6,
    name: "Chris Evans",
    role: "Marketer",
    avatar: "/images/person2.png",
    rating: 4,
    title: "Highly Recommended",
    text: "I recommend this to every business owner I know. It’s simple, effective, and powerful.",
    date: "21.05.2024",
  },
];

export default function Testimonials() {
  const [startIndex, setStartIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(3);

  // Detect screen size and adjust cards per page
  useEffect(() => {
    const updateCardsPerPage = () => {
      if (window.innerWidth < 640) {
        setCardsPerPage(1); // mobile
      } else if (window.innerWidth < 1024) {
        setCardsPerPage(2); // tablet
      } else {
        setCardsPerPage(3); // desktop
      }
    };

    updateCardsPerPage();
    window.addEventListener("resize", updateCardsPerPage);
    return () => window.removeEventListener("resize", updateCardsPerPage);
  }, []);

  const prevSlide = () => {
    setStartIndex((prev) =>
      prev - cardsPerPage < 0
        ? Math.max(testimonials.length - cardsPerPage, 0)
        : prev - cardsPerPage
    );
  };

  const nextSlide = () => {
    setStartIndex((prev) =>
      prev + cardsPerPage >= testimonials.length ? 0 : prev + cardsPerPage
    );
  };

  const visibleCards = testimonials.slice(startIndex, startIndex + cardsPerPage);

  return (
    <section id="testimonials" className="py-16 bg-white">
      {/* Heading */}
      <div className="text-center max-w-7xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
          What Our Hosts Say
        </h2>
        <p className="mt-3 text-gray-600 text-sm sm:text-base">
          Real stories from real hosts who’ve transformed their business with
          HostPro
        </p>
      </div>

      {/* Slider */}
      <div className="relative mt-12 max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-6">
          {visibleCards.map((t) => (
            <div
              key={t.id}
              className="
                w-full sm:w-[300px] md:w-[360px] lg:w-[400px]
                bg-white border rounded-xl shadow-sm p-6
                transition-all duration-500 cursor-pointer
                hover:scale-105 hover:-translate-y-2
              "
            >
              {/* Header + Rating */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                  <div>
                    <h4 className="text-gray-900 font-semibold">{t.name}</h4>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={14}
                      className={`${
                        idx < t.rating
                          ? "fill-blue-400 text-blue-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t my-4" />

              {/* Body */}
              <h4 className="text-gray-900 font-semibold mb-4">{t.title}</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{t.text}</p>

              {/* Divider */}
              <div className="border-t my-4" />

              {/* Footer */}
              <div className="flex justify-between items-center text-sm text-gray-500">
                <Image
                  src="/images/short-logo.png"
                  alt="logoshort"
                  width={25}
                  height={25}
                />
                <span>{t.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Arrows */}
        <div className="flex justify-center gap-6 mt-8">
          <button onClick={prevSlide} className="p-2 transition">
            <ArrowLeft size={20} />
          </button>
          <button onClick={nextSlide} className="p-2 transition">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
