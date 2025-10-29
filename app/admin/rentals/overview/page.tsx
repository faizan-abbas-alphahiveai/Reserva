"use client";

import { useState } from "react";
import { Menu, Trash2, SquarePen } from "lucide-react";
import Sidebar from "@/components/admin-layout/rental-sidebar/sidebar";

export default function Overview() {
  const [active, setActive] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar component */}
      <Sidebar
        // active={active}
        // setActive={setActive}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main content area */}
      <div className="flex-1 p-6">
        {/* Mobile Header */}
        <div className="flex items-center justify-between mb-6 md:hidden">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-gray-700 hover:text-gray-900"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-lg font-semibold text-gray-900">Overview</h1>
          </div>

          <button className="flex items-center gap-1 text-xs sm:text-sm text-red-600 border border-red-200 rounded-md px-2 sm:px-3 py-1 hover:bg-red-50">
            <Trash2 size={14} /> Delete
          </button>
        </div>

        {/* Desktop Header */}
        <div className="hidden md:flex justify-between items-center mb-6">
          <h1 className="text-xl font-semibold text-gray-900">Overview</h1>
          <button className="flex items-center gap-2 text-sm text-red-600 border border-red-200 rounded-md px-3 py-1 hover:bg-red-50">
            <Trash2 size={16} /> Delete Rental
          </button>
        </div>

        {/* Content sections */}
        <div className="space-y-4">
          <Section
            title="Name and description"
            description="Provide a name, internal name, and description for your rental"
            content={
              <>
                <p className="text-sm font-medium text-gray-600">
                  The Lavender Room, Co. Meath
                </p>
                <p className="text-sm text-gray-600">
                  Welcome to “The Lavender Room” single occupancy with dedicated
                  wetroom in Ladytyh Lodge. Enjoy the small orchard by a...
                </p>
              </>
            }
          />

          <Section
            title="Rental info"
            description="What are the key facts about your place?"
            content={
              <>
                <p className="text-sm text-gray-600">House</p>
                <p className="text-sm text-gray-600">1-1 Guest-1 Unit</p>
              </>
            }
          />

          <Section
            title="Rooms"
            description="List all the rooms that are available in your rental"
            content={
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Bathroom (private)</li>
                <li>Bedroom (private)</li>
                <li>Dining room (private)</li>
                <li>Kitchen (private)</li>
                <li>Living room (shared)</li>
              </ul>
            }
          />

          <Section
            title="Sleeping arrangements"
            description="What are the sleeping arrangements for your rental?"
            content={<p className="text-sm text-gray-600">Single bed</p>}
          />
        </div>
      </div>
    </div>
  );
}

interface SectionProps {
  title: string;
  description: string;
  content: React.ReactNode;
}

function Section({ title, description, content }: SectionProps) {
  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h2 className="text-sm font-medium text-gray-900">{title}</h2>
          <p className="text-xs text-gray-500">{description}</p>
        </div>
        <button className="text-gray-800 hover:text-gray-600">
          <SquarePen size={16} />
        </button>
      </div>
      <div className="pl-1">{content}</div>
    </div>
  );
}
