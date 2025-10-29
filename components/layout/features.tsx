"use client";

import Image from "next/image";

const features = [
  {
    title: "Channel Manager",
    description: "Centralizes and streamlines all your booking channels.",
    icon: "/images/f1.png",
  },
  {
    title: "Central Reservation System",
    description: "Like a command center, managing all bookings in one place.",
    icon: "/images/f2.png",
  },
  {
    title: "Financial Dashboard",
    description:
      "Like a smart accountant, tracking revenue and performance instantly.",
    icon: "/images/f3.png",
  },
  {
    title: "Messaging Platform",
    description: "Like a hotline, connecting you instantly with every guest.",
    icon: "/images/f4.png",
  },
];

const actionFeatures = [
  {
    title: "Unified Calendar View",
    description:
      "See all your properties and bookings in one comprehensive calendar interface.",
    image: "/images/action1.png",
  },
  {
    title: "Revenue Insights",
    description:
      "Track your earnings with detailed analytics and forecasting tools.",
    image: "/images/action2.png",
  },
  {
    title: "Smart Message Templates",
    description: "Automated responses that feel personal and save you hours.",
    image: "/images/action3.png",
  },
];

export default function FeaturesSection() {
  return (
    <div
    id="features"
      className="min-h-screen"
      style={{
        background: "linear-gradient(110deg, #e0f2fe 0%, #ffffff 100%)",
      }}
    >
      {/* Platform Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto sm:px-6 px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:3xl md:text-4xl font-bold text-gray-900">
            Everything You Need in One Platform
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto sm:text-base">
            Streamline your Airbnb management with our comprehensive suite of
            tools designed specifically for family hosts.
          </p>

          <div className="mt-12 grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 transform transition-transform duration-300 hover:scale-105 hover:shadow-lg"
              >
                <div className="w-20 h-20 mb-4">
                  <Image
                    src={feature.icon}
                    alt={`${feature.title} icon`}
                    width={60}
                    height={60}
                  />
                </div>
                <h3 className="text-md text-left font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-left text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* See It in Action Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            See It in Action
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Get a closer look at the features that make hosting effortless
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {actionFeatures.slice(0, 2).map((item, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 text-left hover:shadow-md transform transition-transform duration-300 hover:scale-105"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 mt-1 mb-6">
                  {item.description}
                </p>
                <div className="mt-4 rounded-lg overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Third item full width */}
          <div className="mt-6">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 text-left hover:shadow-md transform transition-transform duration-300 hover:scale-105">
              <h3 className="text-lg font-semibold text-gray-900">
                {actionFeatures[2].title}
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                {actionFeatures[2].description}
              </p>
              <div className="mt-4 rounded-lg overflow-hidden">
                <Image
                  src={actionFeatures[2].image}
                  alt={actionFeatures[2].title}
                  width={1200}
                  height={500}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
