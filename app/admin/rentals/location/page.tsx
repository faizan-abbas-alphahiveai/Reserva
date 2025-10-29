"use client";

import { useState } from "react";
import { SquarePen, Menu, X } from "lucide-react";
import Sidebar from "@/components/admin-layout/rental-sidebar/sidebar";
import DistancesDialog from "@/components/admin-layout/distance-dialog";
import DirectionsDialog from "@/components/admin-layout/direction-dialog";

export default function LocationPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openDialog, setOpenDialog] = useState<"distances" | "directions" | null>(null);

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
          <h1 className="text-lg font-semibold mb-6 text-gray-800">Location</h1>

          <div className="space-y-4">
            {/* Address */}
            <div className="border border-gray-200 rounded-lg p-4">
              <h2 className="text-sm font-medium text-gray-800 mb-1">Address</h2>
              <p className="text-xs text-gray-500 mb-2">Edit your location details.</p>
              <p className="text-sm text-gray-800">
                Stoneybrook Lodge, C15 H3N0, Municipal District of Kells, Ireland
              </p>
            </div>

            {/* Distances */}
            <div className="border border-gray-200 rounded-lg p-4 flex justify-between items-start">
              <div>
                <h2 className="text-sm font-medium text-gray-800 mb-1">Distances</h2>
                <p className="text-xs text-gray-500">Edit distances to nearby transport options.</p>
              </div>
              <button
                onClick={() => setOpenDialog("distances")}
                className="text-gray-800 hover:text-gray-700"
                aria-label="Edit Distances"
              >
                <SquarePen size={16} />
              </button>
            </div>

            {/* Custom Map */}
            <div className="border border-gray-200 rounded-lg p-4">
              <h2 className="text-sm font-medium text-gray-800 mb-1">Custom map</h2>
              <p className="text-xs text-gray-500">
                Use an image or custom map to illustrate the rental’s location
              </p>
            </div>

            {/* Directions */}
            <div className="border border-gray-200 rounded-lg p-4 flex justify-between items-start">
              <div>
                <h2 className="text-sm font-medium text-gray-800 mb-1">Directions</h2>
                <p className="text-xs text-gray-500">
                  Explain how guests can reach your rental
                </p>
              </div>
              <button
                onClick={() => setOpenDialog("directions")}
                className="text-gray-800 hover:text-gray-700"
                aria-label="Edit Directions"
              >
                <SquarePen size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dialogs */}
      {openDialog === "distances" && (
        <DistancesDialog onClose={() => setOpenDialog(null)} />
      )}
      {openDialog === "directions" && (
        <DirectionsDialog onClose={() => setOpenDialog(null)} />
      )}
    </div>
  );
}
