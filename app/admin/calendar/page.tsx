"use client";

import OverviewCard from "@/components/admin-layout/dashboard/overview-card";
import Calendar, { Booking } from "@/components/admin-layout/calendar/calendar";
import Image from "next/image";

const rooms = [
  "Deluxe Ocean View – Room 101",
  "Suite Sea View – Room 102",
  "Single Suite View – Room 103",
];

const bookings: Booking[] = [
  {
    id: 1,
    guest: "John Basder",
    source: "Airbnb",
    start: "2025-01-01",
    end: "2025-01-02",
    room: "Deluxe Ocean View – Room 101",
  },
  {
    id: 2,
    guest: "John Basder",
    source: "Booking.com",
    start: "2025-01-03",
    end: "2025-01-04",
    room: "Suite Sea View – Room 102",
  },
  {
    id: 3,
    guest: "John Basder",
    source: "Booking.com",
    start: "2025-01-15",
    end: "2025-01-20",
    room: "Single Suite View – Room 103",
  },
];

export default function BookingPage() {
  return (
    <div className="p-6 space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#434342]">
            Booking Calendar
          </h1>
          <p className="text-sm text-gray-500 mt-3">
            Manage all your property reservations
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Avatar with active indicator */}
          <div className="relative w-10 h-10">
            <Image
              src="/images/avatarr.png"
              alt="User"
              width={40}
              height={40}
              className="object-cover rounded-full"
            />
            <span className="absolute top-0 right-0 w-3 h-3 bg-[#B5FFC1] rounded-full"></span>
          </div>

          {/* User Info */}
          <div className="text-xs sm:text-sm">
            <p className="font-medium">Brooklyn Simmons</p>
            <p className="text-gray-500">brooklyn@simmons.com</p>
          </div>
        </div>
      </header>
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <OverviewCard
          title="Check-ins Today"
          value="4"
          subtext="vs last Week"
          trend="+25%"
          icon="/images/icon-1.png"
          borderColor="border-[#2D6CDF]"
          backgroundColor="bg-sky-50"
        />
        <OverviewCard
          title="Check-outs Today"
          value="3"
          subtext="vs last Week"
          trend="Same"
          icon="/images/icon-2.png"
          borderColor="border-[#802DDF]"
          backgroundColor="bg-purple-50"
        />
        <OverviewCard
          title="Occupancy Rate"
          value="87%"
          subtext="vs last Week"
          trend="+5%"
          icon="/images/icon-3.png"
          borderColor="border-[#DF9E2D]"
          backgroundColor="bg-yellow-50"
        />
        <OverviewCard
          title="Today's Revenue"
          value="$1,458"
          subtext="vs yesterday"
          trend="+18%"
          icon="/images/icon-4.png"
          borderColor="border-[#2DDF65]"
          backgroundColor="bg-green-50"
        />
      </div>

      {/* Calendar */}
      <Calendar
  bookings={bookings}
  rooms={rooms}
  onCreateReservation={() => alert("Create reservation clicked")}
/>

    </div>
  );
}
