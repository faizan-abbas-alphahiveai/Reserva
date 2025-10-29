"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface Platform {
  id: string;
  name: string;
  description: string;
  iconPath: string;
  color: string;
  buttonColor: string;
  isConnected: boolean;
  isLoading: boolean;
}

export default function ConnectPlatforms() {
  const router = useRouter();
  const [platforms, setPlatforms] = useState<Platform[]>([
    {
      id: "airbnb",
      name: "Airbnb",
      description: "OAuth integration via Airbnb API",
      iconPath: "/images/airbnbb.png",
      color: "bg-red-500",
      buttonColor: "bg-red-500 hover:bg-red-600",
      isConnected: false,
      isLoading: false,
    },
    {
      id: "booking",
      name: "Booking.com",
      description: "Partner portal integration",
      iconPath: "/images/bookingg.png",
      color: "bg-blue-600",
      buttonColor: "bg-blue-600 hover:bg-blue-700",
      isConnected: false,
      isLoading: false,
    },
  ]);

  const handleConnect = async (platformId: string) => {
    setPlatforms((prev) =>
      prev.map((platform) =>
        platform.id === platformId ? { ...platform, isLoading: true } : platform
      )
    );

    setTimeout(() => {
      setPlatforms((prev) =>
        prev.map((platform) =>
          platform.id === platformId
            ? { ...platform, isLoading: false, isConnected: true }
            : platform
        )
      );
    }, 3000);
  };

  const handleContinue = () => {
    router.push("/admin/dashboard");
  };

  const anyConnected = platforms.some((p) => p.isConnected);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-gray-50">
      {/* Background image */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/background.png"
          alt="Background"
          fill
          className="object-cover opacity-30"
          priority
          sizes="100vw"
        />
      </div>

      <div className="relative w-full max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-200/50 backdrop-blur-sm">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8 px-2 sm:px-0">
            <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1 sm:mb-2">
              Connect Your Platforms
            </h1>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
              Integrate with your booking channels to
              <br />
              centralize management
            </p>
          </div>

          {/* Platform List */}
          <div className="space-y-4 mb-6 px-2 sm:px-0">
            {platforms.map((platform) => (
              <div
                key={platform.id}
                className="space-y-3 border border-gray-200 p-4 rounded-lg"
              >
                {/* Platform Info */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
                  <div className="flex items-center space-x-3">
                    {/* Platform Icon */}
                    <div className="w-12 h-12 flex items-center justify-center overflow-hidden rounded-md flex-shrink-0">
                      <Image
                        src={platform.iconPath}
                        alt={`${platform.name} icon`}
                        width={48}
                        height={48}
                        className="object-contain rounded-md"
                      />
                    </div>

                    {/* Platform Details */}
                    <div className="min-w-0">
                      <h3 className="font-medium text-gray-900 text-base sm:text-lg truncate">
                        {platform.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 truncate">
                        {platform.description}
                      </p>
                    </div>
                  </div>

                  {/* Connection Status */}
                  <div className="text-right flex-shrink-0">
                    {platform.isConnected ? (
                      <span className="text-xs sm:text-sm text-green-600 bg-green-100 rounded-full px-2 py-1 font-medium whitespace-nowrap">
                        Connected
                      </span>
                    ) : (
                      <span className="text-xs sm:text-sm text-gray-500 bg-gray-100 rounded-full px-2 py-1 whitespace-nowrap">
                        Not Connected
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                {platform.isConnected ? (
                  <button
                    disabled
                    className="w-full py-3 px-4 bg-green-500 text-white rounded-lg font-medium flex items-center justify-center space-x-2 transition-all duration-200 text-sm sm:text-base"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>{platform.name} Connected</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleConnect(platform.id)}
                    disabled={platform.isLoading}
                    className={`w-full py-2 px-4 ${platform.buttonColor} disabled:bg-gray-400 text-white rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 text-sm sm:text-base`}
                  >
                    {platform.isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Connecting...</span>
                      </>
                    ) : (
                      <span>Connect via {platform.name} API</span>
                    )}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Continue Button */}
          <button
            onClick={handleContinue}
            disabled={!anyConnected}
            className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 text-sm sm:text-base ${
              anyConnected
                ? "bg-[#53CFF0] hover:bg-[#53CFF0] text-black"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Continue to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
