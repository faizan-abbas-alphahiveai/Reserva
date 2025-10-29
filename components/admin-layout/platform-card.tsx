"use client";

import { useState } from "react";
import Image from "next/image";

export function PlatformCard({
  name,
  description,
  iconPath = "/images/airbnb.png",
  isConnected = false,
}: {
  name: string;
  description: string;
  iconPath?: string;
  isConnected?: boolean;
}) {
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(isConnected);

  const handleConnect = async () => {
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setConnected(true);
    }, 2500);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3 max-w-full">
      {/* Flex container responsive: column on small, row on md+ */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="flex items-center space-x-3 mb-3 md:mb-0 flex-1 min-w-0">
          <div className="w-10 h-10 md:w-8 md:h-8 bg-red-500 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
            <Image
              src={iconPath}
              alt={`${name} icon`}
              width={24} // slightly bigger on small, smaller on md
              height={24}
              className="object-contain"
            />
          </div>
          <div className="min-w-0">
            <h3 className="font-medium text-gray-900 text-lg md:text-base truncate">{name}</h3>
            <p className="text-sm md:text-xs text-gray-500 truncate">{description}</p>
          </div>
        </div>

        <span
          className={`text-sm font-medium whitespace-nowrap mb-2 md:mb-0 ${
            connected ? "text-green-600" : "text-gray-500"
          }`}
        >
          {connected ? "Connected" : "Not Connected"}
        </span>
      </div>

      {/* Button full width always, but adjust padding/text sizes */}
      {connected ? (
        <button
          disabled
          className="w-full py-3 md:py-2 px-4 bg-[#16A34A] text-white text-base md:text-sm rounded-lg font-medium"
        >
          ✓ {name} Connected
        </button>
      ) : (
        <button
          onClick={handleConnect}
          disabled={loading}
          className="w-full py-3 md:py-2 px-4 bg-gray-300 hover:bg-gray-400 disabled:bg-gray-300 text-gray-700 text-base md:text-sm rounded-lg font-medium flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 md:w-4 md:h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
              <span>Connecting...</span>
            </>
          ) : (
            <span>Connect via {name} API</span>
          )}
        </button>
      )}
    </div>
  );
}
