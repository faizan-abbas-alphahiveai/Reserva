"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";
import Sidebar from "@/components/admin-layout/rental-sidebar/sidebar";
import { Menu } from "lucide-react";

export default function ChannelsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        {/* Mobile Header */}
        <div className="flex items-center justify-between mb-4 md:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-gray-700 hover:text-gray-900"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Page Header */}
        <h1 className="text-xl font-semibold mb-2">CHANNELS</h1>
        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
          The Rezerva channel manager connects you to the most important
          channels on the market. Easily synchronize your calendars to prevent
          double reservations and enjoy managing rates, messaging and payments
          from one central platform. Here you can edit your listing settings,
          increase or decrease your pricing, publish or unpublish listings.
          Rezerva features both API and iCal integrations.
        </p>

        {/* Airbnb Section */}
        <div className="border-t pt-4">
          <p className="text-sm font-medium text-gray-800 mb-3">
            Airbnb API User:{" "}
            <span className="font-normal text-gray-800">352948972</span>
          </p>

          {/* Responsive Table Wrapper */}
          <div className="overflow-x-auto">
            <div className="min-w-[600px] border rounded-lg overflow-hidden bg-white shadow-sm">
              {/* Header */}
              <div className="grid grid-cols-3 text-sm bg-gray-50 font-medium text-gray-700">
                <div className="flex items-center justify-start space-x-2 p-3 border-r">
                  <Image
                    src="/images/mini-a.png"
                    alt="Airbnb"
                    width={18}
                    height={18}
                  />
                  <span>Airbnb</span>
                </div>

                <div className="flex items-center justify-start space-x-2 p-3 border-r">
                  <div className="w-3 h-3 bg-gray-400 rounded-sm"></div>
                  <span>Lodgify</span>
                </div>

                <div className="flex items-center justify-start p-3">
                  <span>Status</span>
                </div>
              </div>

              {/* Row */}
              <div className="grid grid-cols-3 text-sm text-gray-700 border-t">
                {/* Airbnb column */}
                <div className="p-3 border-r">
                  <p className="font-medium truncate">
                    The Lavender Room. Co. Meath
                  </p>
                  <p className="text-gray-500 text-xs mt-2">
                    1435001074124931020
                  </p>
                </div>

                {/* Lodgify column */}
                <div className="p-3 border-r text-gray-600">
                  <p className="font-medium truncate">
                    The Lavender Room, Co. Meath 178714
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    The Lavender Room, Co Meath 178714
                  </p>
                </div>

                {/* Status column */}
                <div className="p-3 text-gray-600">
                  <p className="font-medium truncate text-gray-800">Listed</p>
                  <p className="text-xs text-gray-400 mt-2">Mark-up: 0%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking.com Section */}
        <div className="mt-8">
          <h2 className="font-semibold text-gray-800 mb-2">Booking.com</h2>

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
              <li>Have the same currency in rezreva and booking.com</li>
              <li>Have the same currency in rezreva and booking.com</li>
            </ul>

            <Button className="w-full sm:w-auto bg-[#53CFF0] hover:bg-[#36b8de] text-black rounded-md text-sm">
              Connect to Booking.com
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
