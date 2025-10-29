"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  icon: string;
  activeIcon: string;
  link: string;
}

const navItems: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "/images/dashboard.png",
    activeIcon: "/images/dashboard-active.png",
    link: "/admin/dashboard",
  },
  {
    id: "calendar",
    label: "Calendar",
    icon: "/images/calendar.png",
    activeIcon: "/images/calendar-active.png",
    link: "/admin/calendar",
  },
  {
    id: "reservation",
    label: "Reservation Management",
    icon: "/images/reservation.png",
    activeIcon: "/images/reservation-active.png",
    link: "/admin/reservations",
  },
  {
    id: "rentals",
    label: "Rentals",
    icon: "/images/reservation.png",
    activeIcon: "/images/reservation-active.png",
    link: "/admin/rentals",
  },
  {
    id: "messages",
    label: "Messages",
    icon: "/images/messages.png",
    activeIcon: "/images/messages-active.png",
    link: "/admin/messages",
  },
  {
    id: "templates",
    label: "Message Templates",
    icon: "/images/templates.png",
    activeIcon: "/images/templates-active.png",
    link: "/admin/message-templates",
  },
  {
    id: "finances",
    label: "Finances",
    icon: "/images/finances.png",
    activeIcon: "/images/finances-active.png",
    link: "/admin/finances",
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: "/images/analytics.png",
    activeIcon: "/images/analytics-active.png",
    link: "/admin/analytics",
  },
  {
    id: "feedback",
    label: "Feedback",
    icon: "/images/feedback.png",
    activeIcon: "/images/feedback-active.png",
    link: "/admin/feedback",
  },
];

const settingsItem: NavItem = {
  id: "settings",
  label: "Settings",
  icon: "/images/settings.png",
  activeIcon: "/images/settings-active.png",
  link: "/admin/settings",
};

export default function Sidebar() {
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const renderNavItem = (item: NavItem) => {
    let isActive = false;

    // Special case: Settings should also be active on edit-profile & feedback
    if (item.id === "settings") {
      isActive =
        pathname.startsWith("/admin/settings") ||
        pathname.startsWith("/admin/settings/edit-profile") ||
        pathname.startsWith("/admin/settings/feedback");
    } else {
      isActive = pathname === item.link;
    }

    return (
      <Link key={item.id} href={item.link}>
        <div
          className={`flex items-center gap-3 px-3 py-2 cursor-pointer rounded-md transition-colors
          ${
            isActive
              ? "bg-sky-100 text-[#53CFF0] border border-[#53CFF0] font-medium"
              : "text-gray-800 hover:bg-sky-50"
          }`}
        >
          <Image
            src={isActive ? item.activeIcon : item.icon}
            alt={item.label}
            width={22}
            height={22}
            className="object-contain"
          />
          {!isMobile && <span>{item.label}</span>}
        </div>
      </Link>
    );
  };

  return (
    <aside
      className={`h-screen border-r bg-white flex flex-col justify-between transition-all duration-300 
      ${isMobile ? "w-20" : "w-84"}`}
    >
      {/* Top Section */}
      <div className="flex flex-col">
        {/* Logo */}
        <div
          className={`flex items-center ${
            isMobile ? "justify-center py-6" : "px-4 py-1"
          }`}
        >
          {!isMobile ? (
            <Image
              src="/images/logo.png"
              alt="Logo"
              width={160}
              height={40}
              priority
            />
          ) : (
            <Image
              src="/images/mobile-logo.png"
              alt="Logo"
              width={28}
              height={28}
              priority
            />
          )}
        </div>

        {/* Search */}
        {!isMobile ? (
          <div className="px-4 mb-3">
            <div className="flex items-center bg-gray-100 border border-gray-300 rounded-md px-4 py-1">
              <Search className="w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search"
                className="bg-transparent w-full px-4 py-1 outline-none text-sm"
              />
            </div>
          </div>
        ) : (
          <div className="flex justify-center mb-2">
            <div className="p-2 rounded-md hover:bg-sky-50 cursor-pointer">
              <Search className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        )}

        {/* Menu Items */}
        <nav
          className={`flex flex-col gap-1 px-2 ${
            isMobile ? "flex-1 justify-center items-center" : ""
          }`}
        >
          {navItems.map(renderNavItem)}
        </nav>
      </div>

      {/* Bottom Section (Settings) */}
      <div className={`px-2 mb-4 ${isMobile ? "flex justify-center" : ""}`}>
        {renderNavItem(settingsItem)}
      </div>
    </aside>
  );
}
