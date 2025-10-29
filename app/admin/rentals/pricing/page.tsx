"use client";

import { SquarePen ,Menu} from "lucide-react";
import { useState } from "react";
import Sidebar from "@/components/admin-layout/rental-sidebar/sidebar";

export default function PricingPage() {
     const [sidebarOpen, setSidebarOpen] = useState(false);
  const basePrices = [
    { day: "Sunday", price: "€88" },
    { day: "Monday", price: "€88" },
    { day: "Tuesday", price: "€88" },
    { day: "Wednesday", price: "€88" },
    { day: "Thursday", price: "€88" },
    { day: "Friday", price: "€92" },
  ];

  return (
     <div className="flex h-screen overflow-hidden bg-white">
          {/* Sidebar */}
          <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
    
          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* Mobile Header */}
            <div className="flex items-center justify-between mb-6 md:hidden">
              <button
                onClick={() => setSidebarOpen(true)}
                className="text-gray-700 hover:text-gray-900"
              >
                <Menu size={24} />
              </button>
            </div>
   <div className="w-full max-w-full rounded-lg">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-lg font-semibold mb-6 text-gray-800">Pricing</h1>
        <div className="mt-6">
          <h2 className="text-xl font-semibold text-gray-800">Nightly Price</h2>
          <p className="text-sm text-gray-500">
            Set your nightly price by adding the base price and mark-up.
          </p>
        </div>
      </div>

      {/* Base Price Section */}
      <div className="bg-white border rounded-xl p-4 mb-4 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-medium text-gray-800">Base price.</h3>
          <SquarePen className="w-4 h-4 text-gray-800 cursor-pointer hover:text-gray-700" />
        </div>
        <p className="text-sm text-gray-500 mb-3">
          Set your base price per night and currency. Customize pricing by day
          of the week if needed.
        </p>
        <div className="bg-gray-50 border rounded-md p-3 text-sm text-gray-700 space-y-1">
          {basePrices.map((item, index) => (
            <div key={index}>
              {item.price} on {item.day}
            </div>
          ))}
        </div>
      </div>

      {/* Markup Section */}
      <div className="bg-white border rounded-xl p-4 mb-4 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-medium text-gray-800">Markup</h3>
          <SquarePen className="w-4 h-4 text-gray-800 cursor-pointer hover:text-gray-700" />
        </div>
        <p className="text-sm text-gray-500 mb-3">
          Adjust the base price sent to each of your external channels.
        </p>
        <div className="bg-gray-50 border rounded-md p-3 text-sm text-gray-700">
          0% (not set)
        </div>
      </div>

      {/* Short Stay Price Section */}
      <div className="bg-white border rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-medium text-gray-800">Short stay price</h3>
          <SquarePen className="w-4 h-4 text-gray-800 cursor-pointer hover:text-gray-700" />
        </div>
        <p className="text-sm text-gray-500">
          Increase nightly price if a guest only stays for a short period of
          time
        </p>
      </div>
    </div>
    </div>
    </div>
  );
}
