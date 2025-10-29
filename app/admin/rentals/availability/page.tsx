"use client";

import { useState } from "react";
import { SquarePen, Menu } from "lucide-react";
import Sidebar from "@/components/admin-layout/rental-sidebar/sidebar";
import Image from "next/image";

export default function AvailabilityPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [availability, setAvailability] = useState({
    bookability: "1 night",
    maxStay: "28 nights",
    prepTime: "None",
    bookingWindow: { min: "365 days", max: "365 days" },
    advanceNotice: "Same day",
    unavailableDays:
      "Check-in: all days available  Check-out: all days available",
  });

  const Card = ({ title, description, children }: any) => (
    <div className="flex justify-between items-start bg-white border rounded-2xl p-4 md:p-6 shadow-sm hover:shadow-md transition-all">
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-500 mt-1">{description}</p>
        <div className="mt-3">{children}</div>
      </div>
      <button className="text-gray-800 hover:text-gray-800 ml-3">
        <SquarePen size={18} />
      </button>
    </div>
  );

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

        <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
        
          Availability
        </h2>

        <div className="space-y-4 md:space-y-5">
          {/* Bookability */}
          <Card
            title="Bookability"
            description="Select the reservation acceptance method for this rental."
          >
            <button className="px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium flex items-center gap-2">
              {availability.bookability}{" "}
              <span className="text-red-500">
                <Image src="/images/red-a.png" alt="Icon" width={17} height={15} />
              </span>
            </button>
          </Card>

          {/* Maximum stay */}
          <Card
            title="Maximum stay"
            description="Set the maximum number of nights your rental can be booked for."
          >
            <button className="px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium flex items-center gap-2">
              {availability.maxStay} <span className="text-red-500">   <Image src="/images/red-a.png" alt="Icon" width={17} height={15} /></span>
            </button>
          </Card>

          {/* Preparation time */}
          <Card
            title="Preparation time"
            description="Set the time between bookings when reservations are not allowed."
          >
            <button className="px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium flex items-center gap-2">
              {availability.prepTime} <span className="text-red-500">   <Image src="/images/red-a.png" alt="Icon" width={17} height={15} /></span>
            </button>
          </Card>

          {/* Booking window */}
          <Card
            title="Booking window"
            description="Limit how many days in advance guests can book."
          >
            <div className="flex flex-wrap gap-2">
              <button className="px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium flex items-center gap-2">
                {availability.bookingWindow.min}{" "}
                <span className="text-red-500">   <Image src="/images/red-a.png" alt="Icon" width={17} height={15} /></span>
              </button>
              <button className="px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium flex items-center gap-2">
                {availability.bookingWindow.max}{" "}
                <span className="text-red-500">   <Image src="/images/red-a.png" alt="Icon" width={17} height={15} /></span>
              </button>
            </div>
          </Card>

          {/* Advance notice */}
          <Card
            title="Advance notice"
            description="Specify the latest time to make a reservation."
          ></Card>

          {/* Unavailable check-in/out days */}
          <Card
            title="Unavailable check-in/out days"
            description="Determine which days of the week are not available for check-in and check-out."
          >
            <button className="px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium flex items-center gap-2 text-gray-700">
              {availability.unavailableDays}
               <span className="text-red-500">   <Image src="/images/red-a.png" alt="Icon" width={17} height={15} /></span>
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
}
