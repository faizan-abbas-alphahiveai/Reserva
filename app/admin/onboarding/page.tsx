"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation"; 

type Step = {
  title: string;
  subtitle: string;
  image: string;
  benefits: string[];
};

const steps: Step[] = [
  {
    title: "PMS for Airbnb Hosts",
    subtitle: "Simplify your entire Airbnb hosting experience today.",
    image: "/images/bg1.png",
    benefits: [
      "Maximize Your Revenue, Minimize Your Effort.",
      "Your Success, Streamlined into One Powerful Platform.",
      "Turn Chaos into Calm and Bookings into Profit.",
    ],
  },
  {
    title: "Smart Calendar Sync",
    subtitle: "Our Channel Manager syncs Airbnb & Booking.com instantly.",
    image: "/images/bg2.png",
    benefits: [
      "Never Double Book Again. Sync every platform instantly, automatically.",
      "Effortless, Automated Calendar Sync. Your availability is always accurate, everywhere.",
      "Reclaim Your Time. Let our smart sync handle the busywork.",
    ],
  },
  {
    title: "One Inbox for Guests",
    subtitle: "Manage all guest conversations from one dashboard.",
    image: "/images/b3.png",
    benefits: [
      "Unify ALL Guest Conversations. Never miss a message across any platform.",
      "One Inbox, Total Control. Manage every conversation from a single dashboard.",
      "Your Communication Headquarters. Streamline all guest chats into one simple place.",
    ],
  },
  {
    title: "Track Your Earnings",
    subtitle: "Understand your performance with clear, smart dashboards.",
    image: "/images/bg4.png",
    benefits: [
      "Master Your Revenue. Your key financial metrics, clear and actionable.",
      "Data-Driven Decisions, Bigger Profits. Understand your performance with smart dashboards.",
      "Turn Insights into Income. Watch your earnings grow with clarity.",
    ],
  },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      router.push("/admin/auth/signup");
    }
  };

  return (
    <div className="flex flex-col-reverse lg:flex-row w-full h-screen bg-white">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col-reverse lg:flex-row w-full h-full"
        >
          {/* Left Section → first on desktop, second on mobile/tablet */}
          <div className="relative w-full lg:w-1/2 h-1/2 border-t border-gray-100 lg:border-t-0 lg:border-r lg:h-screen">
            <img
              src={steps[step].image}
              alt={steps[step].title}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Benefits Overlay */}
            <div className="absolute bottom-6 left-6 bg-[#00000080] backdrop-blur-sm text-white p-4 rounded-xl text-sm max-w-sm shadow-xl">
              <h3 className="font-semibold mb-2">Benefit-Oriented</h3>
              <ul className="list-disc list-inside space-y-1 text-xs lg:text-sm">
                {steps[step].benefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Section → second on desktop, first on mobile/tablet */}
          <div className="relative w-full lg:w-1/2 flex flex-col justify-center items-center px-6 lg:px-20 py-12 text-center h-1/2 lg:h-screen overflow-hidden">
            {/* Background Image */}
            <Image
              src="/images/Light.png"
              alt="Background"
              fill
              className="absolute inset-0 object-cover z-0"
              priority
            />
            {/* Background Pattern */}
            <Image
              src="/images/hero-vector.png"
              alt="Pattern Background"
              width={800}
              height={400}
              className="absolute -top-5 -right-5 scale-110 pointer-events-none select-none"
            />

            <div className="max-w-md relative z-10">
              {/* Logo */}
              <div className="flex flex-col items-center justify-center mt-2 mb-2">
                <Image
                  src="/images/logo.png"
                  alt="Rezerva Logo"
                  width={180}
                  height={80}
                />
              </div>

              {/* Title */}
              <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 gap-2 mb-3">
                {step === 0 && (
                  <span className="text-[#53CFF0]">Welcome to </span>
                )}
                {steps[step].title}
              </h2>

              {/* Subtitle */}
              <p className="text-gray-600 text-base md:text-md mb-10 text-center max-w-xs mx-auto">
                {steps[step].subtitle}
              </p>

              {/* Button */}
              <button
                onClick={handleNext}
                className="bg-[#00B8E9] hover:bg-[#53CFF0] text-black px-20 md:px-40 py-3 rounded-lg font-medium transition duration-200"
              >
                {step < steps.length - 1 ? "Next" : "Get Started"}
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
