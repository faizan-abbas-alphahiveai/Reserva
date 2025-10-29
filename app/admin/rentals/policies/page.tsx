"use client";

import { EllipsisVertical, Menu, SquarePen } from "lucide-react";
import { useState } from "react";
import Sidebar from "@/components/admin-layout/rental-sidebar/sidebar";

export default function PolicyPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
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

        <h1 className="text-xl font-semibold text-gray-900 mb-8">Policy</h1>

        {/* Reservation Policies */}
        <section className="mb-10">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Reservation policies
          </h2>

          {/* Policy Card */}
          <div className="border rounded-lg p-4 mb-4">
            <div className="flex justify-between items-start mb-3">
              <h2 className="text-md font-semibold text-gray-900 mb-1">
                Policy
              </h2>
              <button className="text-gray-800 hover:text-gray-700">
                <EllipsisVertical className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-2">
              Assign an existing policy to this rental or create a new policy.
            </p>

            <div className="bg-gray-50 border rounded-md p-3">
              <h3 className="text-sm font-medium text-gray-600 mb-1">
                Primary policy
              </h3>
              <p className="text-xs text-gray-600 mb-1">
                All paid prepayments are non-refundable.
              </p>
              <p className="text-xs text-gray-600 mb-1">
                50% due at time of booking. Remaining balance due 7 day(s)
                before arrival.
              </p>
              <p className="text-xs text-gray-600 mb-1">
                No security deposit is due.
              </p>
            </div>
          </div>

          {/* Bookability */}
          <div className="border rounded-lg p-4 mb-4">
            <div className="flex justify-between items-start mb-3">
              <h2 className="text-md font-semibold text-gray-500 mb-1">
                Bookability
              </h2>
              <button className="text-gray-800 hover:text-gray-700">
                <SquarePen className="w-4 h-4" />
              </button>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-4">
                Select the reservation acceptance method for this rental.
              </p>
              <button className="bg-gray-100 border rounded-md px-3 py-1 text-xs text-gray-700">
                Booking request
              </button>
            </div>
          </div>

          {/* Check-in/out times */}
          <div className="border rounded-lg p-4 flex justify-between items-start">
            <div>
              <h2 className="text-md font-semibold text-gray-700 mb-3">
                Check-in/out times
              </h2>
              <p className="text-sm text-gray-600 mb-3">
                Establish check in and check out time policies.
              </p>
              <button className="bg-gray-100 border rounded-md px-3 py-1 text-xs text-gray-700">
                Check-in: 3pm | Check-out: 11am
              </button>
            </div>
            <button className="text-gray-800 hover:text-gray-700">
              <SquarePen className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Website Legal Info */}
        <section>
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Website legal info
          </h2>

          <div className="border rounded-lg p-4 mb-4">
            <div className="flex justify-between items-start mb-3">
              <h2 className="text-md font-semibold text-gray-900 mb-1">
                Policy
              </h2>
             
            </div>

            <p className="text-sm text-gray-600 mb-2">
              Assign an existing policy to this rental or create a new policy.
            </p>

            <div className="bg-gray-50 border rounded-md p-3">
              <h3 className="text-sm font-medium text-gray-600 mb-1">
                Primary policy
              </h3>
              <p className="text-xs text-gray-600 mb-1">
                All paid prepayments are non-refundable.
              </p>
              <p className="text-xs text-gray-600 mb-1">
                50% due at time of booking. Remaining balance due 7 day(s)
                before arrival.
              </p>
              <p className="text-xs text-gray-600 mb-1">
                No security deposit is due.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
