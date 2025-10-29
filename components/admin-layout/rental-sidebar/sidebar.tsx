"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  House,
  Image as ImageIcon,
  Logs,
  Contact,
  Clock,
  ReceiptText,
  CalendarDays,
  NotebookText,
  Calendar,
  Link2,
  Lightbulb,
  X,
} from "lucide-react";
import clsx from "clsx";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const sidebarItems = [
  {
    name: "Overview",
    icon: <House size={18} />,
    href: "/admin/rentals/overview",
  },
  {
    name: "Photos",
    icon: <ImageIcon size={18} />,
    href: "/admin/rentals/photos",
  },
  {
    name: "Location",
    icon: <Logs size={18} />,
    href: "/admin/rentals/location",
  },
  {
    name: "Contact",
    icon: <Contact size={18} />,
    href: "/admin/rentals/contact",
  },
  {
    name: "Messaging",
    icon: <Clock size={18} />,
    href: "/admin/rentals/messaging",
  },
  {
    name: "Pricing",
    icon: <ReceiptText size={18} />,
    href: "/admin/rentals/pricing",
  },
  {
    name: "Availability",
    icon: <CalendarDays size={18} />,
    href: "/admin/rentals/availability",
  },
  {
    name: "Policies",
    icon: <NotebookText size={18} />,
    href: "/admin/rentals/policies",
  },
  {
    name: "Season Rates",
    icon: <Lightbulb size={18} />,
    href: "/admin/rentals/season-rates",
  },
  {
    name: "Sync Settings",
    icon: <Link2 size={18} />,
    href: "/admin/rentals/sync-settings",
  },
];

export default function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
  const pathname = usePathname();

  return (
  <div
  className={clsx(
    "absolute md:static top-0 left-30 z-30 bg-white border-r border-gray-200 w-64 flex flex-col justify-between p-3 h-full overflow-hidden transition-transform duration-300",
    sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
  )}
>


      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        {/* Left Section: Image + Text */}
        <div className="flex items-center gap-3">
          {/* Image with gray background */}
          <div className="w-12 h-12 bg-gray-200 rounded-md flex items-center justify-center overflow-hidden">
            <img
              src="/images/avatarr.png" // replace with your actual image path
              alt="Listing"
              className="w-full h-full object-cover rounded-md"
            />
          </div>

          {/* Name and Status */}
          <div className="flex flex-col">
            <h2 className="text-base font-semibold text-gray-800"> Name</h2>
            <p className="text-sm text-gray-600">Complete</p>
          </div>
        </div>

        {/* Close Button (mobile only) */}
        <button
          className="md:hidden text-gray-500 hover:text-gray-700"
          onClick={() => setSidebarOpen(false)}
        >
          <X size={20} />
        </button>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto">
        {/* Rental Details */}
        <p className="px-4 text-sm text-gray-500 mb-2">Rental Details</p>
        {sidebarItems.slice(0, 5).map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setSidebarOpen(false)}
            className={clsx(
              "flex items-center w-full px-4 py-2 text-sm gap-3 rounded-md transition-all",
              pathname === item.href
                ? "bg-gray-200 font-medium text-gray-900"
                : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            )}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}

        {/* Reservation Setup */}
        <p className="px-4 text-sm text-gray-500 mt-4 mb-2">
          Reservation Setup
        </p>
        {sidebarItems.slice(5, 9).map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setSidebarOpen(false)}
            className={clsx(
              "flex items-center w-full px-4 py-2 text-sm gap-3 rounded-md transition-all",
              pathname === item.href
                ? "bg-gray-200 font-medium text-gray-900"
                : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            )}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}

        {/* Channels */}
        <p className="px-4 text-sm text-gray-500 mt-4 mb-2">Channels</p>
        {sidebarItems.slice(9).map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setSidebarOpen(false)}
            className={clsx(
              "flex items-center w-full px-4 py-2 text-sm gap-3 rounded-md transition-all",
              pathname === item.href
                ? "bg-gray-200 font-medium text-gray-900"
                : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            )}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}
