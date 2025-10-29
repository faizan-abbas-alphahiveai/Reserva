"use client";

import { useState } from "react";
import Image from "next/image";

import { CalendarDays, Users } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type ReservationStatus =
  | "Check in"
  | "Check out"
  | "Confirmed"
  | "Pending"
  | "Completed";

type ReservationCategory = "Present" | "Upcoming" | "Past";

interface Reservation {
  id: string;
  guestName: string;
  guests: number;
  source: string;
  checkIn: string;
  checkOut: string;
  status: ReservationStatus;
  total: number;
  category: ReservationCategory;
  avatarUrl: string;
}

const reservations: Reservation[] = [
  {
    id: "1",
    guestName: "John Deo",
    guests: 2,
    source: "Airbnb",
    checkIn: "Sep 7",
    checkOut: "Sep 10",
    status: "Check in",
    total: 345,
    category: "Present",
    avatarUrl: "/images/john.png",
  },
  {
    id: "2",
    guestName: "John Deo",
    guests: 2,
    source: "Booking.com",
    checkIn: "Sep 7",
    checkOut: "Sep 10",
    status: "Check in",
    total: 678,
    category: "Present",
    avatarUrl: "/images/john1.png",
  },
  {
    id: "3",
    guestName: "John Deo",
    guests: 2,
    source: "Direct",
    checkIn: "Sep 7",
    checkOut: "Sep 10",
    status: "Check out",
    total: 240,
    category: "Present",
    avatarUrl: "/images/john.png",
  },
  {
    id: "4",
    guestName: "John Deo",
    guests: 2,
    source: "Direct",
    checkIn: "Sep 7",
    checkOut: "Sep 10",
    status: "Confirmed",
    total: 320,
    category: "Upcoming",
    avatarUrl: "/images/john1.png",
  },
  {
    id: "5",
    guestName: "John Deo",
    guests: 2,
    source: "Airbnb",
    checkIn: "Sep 7",
    checkOut: "Sep 10",
    status: "Pending",
    total: 120,
    category: "Upcoming",
    avatarUrl: "/images/john.png",
  },
  {
    id: "6",
    guestName: "John Deo",
    guests: 2,
    source: "Direct",
    checkIn: "Sep 7",
    checkOut: "Sep 10",
    status: "Confirmed",
    total: 658,
    category: "Upcoming",
    avatarUrl: "/images/john1.png",
  },
  {
    id: "7",
    guestName: "John Deo",
    guests: 2,
    source: "Booking.com",
    checkIn: "Sep 7",
    checkOut: "Sep 10",
    status: "Completed",
    total: 348,
    category: "Past",
    avatarUrl: "/images/john.png",
  },
  {
    id: "8",
    guestName: "John Deo",
    guests: 2,
    source: "Direct",
    checkIn: "Sep 7",
    checkOut: "Sep 10",
    status: "Completed",
    total: 567,
    category: "Past",
    avatarUrl: "/images/john1.png",
  },
  {
    id: "9",
    guestName: "John Deo",
    guests: 2,
    source: "Booking.com",
    checkIn: "Sep 7",
    checkOut: "Sep 10",
    status: "Completed",
    total: 300,
    category: "Past",
    avatarUrl: "/images/john.png",
  },
];

const statusColorMap: Record<ReservationStatus, string> = {
  "Check in": "bg-green-100 text-green-800",
  "Check out": "bg-red-100 text-red-800",
  Confirmed: "bg-blue-100 text-blue-800",
  Pending: "bg-yellow-100 text-yellow-800",
  Completed: "bg-gray-100 text-gray-800",
};

export default function ReservationPage() {
  const [search, setSearch] = useState("");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredReservations = reservations.filter((r) => {
    return (
      r.guestName.toLowerCase().includes(search.toLowerCase()) &&
      (sourceFilter === "all" || r.source === sourceFilter) &&
      (statusFilter === "all" || r.status === statusFilter)
    );
  });

  const categories: ReservationCategory[] = ["Present", "Upcoming", "Past"];

  return (
    <div className="max-w-full mx-auto px-4 py-6 sm:py-8 space-y-8">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-[#434342]">
          Reservations Management
        </h1>

        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="relative w-10 h-10 shrink-0">
            <Image
              src="/images/avatarr.png"
              alt="User"
              width={40}
              height={40}
              className="object-cover rounded-full"
            />
            <span className="absolute top-0 right-0 w-3 h-3 bg-[#B5FFC1] rounded-full" />
          </div>

          {/* User Info */}
          <div className="text-xs sm:text-sm truncate">
            <p className="font-medium">Brooklyn Simmons</p>
            <p className="text-gray-500">brooklyn@simmons.com</p>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-gray-700">
            Check-in From
          </label>
          <input type="date" className="border p-2 rounded-md w-full" />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-gray-700">
            Check-in To
          </label>
          <input type="date" className="border p-2 rounded-md w-full" />
        </div>

        {/* Filter by Source */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-gray-700">
            Filter By Source
          </label>
          <Select value={sourceFilter} onValueChange={setSourceFilter}>
            <SelectTrigger className="border p-2 rounded-md w-full">
              <SelectValue placeholder="All Sources" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="Airbnb">Airbnb</SelectItem>
              <SelectItem value="Booking.com">Booking.com</SelectItem>
              <SelectItem value="Direct">Direct</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Filter by Status */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-gray-700">
            Filter By Status
          </label>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="border p-2 rounded-md w-full">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="Confirmed">Confirmed</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Check in">Check in</SelectItem>
              <SelectItem value="Check out">Check out</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-gray-700">
            Search Guest Name
          </label>
          <input
            type="text"
            placeholder="Search guest name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-2 rounded-md w-full"
          />
        </div>
      </div>

      {/* Reservation Sections */}
      {categories.map((category) => {
        const items = filteredReservations.filter(
          (r) => r.category === category
        );

        return (
          <div key={category}>
            <div className="flex items-center gap-2 mt-6 mb-3">
              <h2 className="text-lg sm:text-xl font-semibold">{category}</h2>
              <span className="text-xs sm:text-sm bg-green-100 px-2 py-1 rounded-full text-[#089206]">
                {items.length} Active
              </span>
            </div>

            <div className="space-y-4">
              {items.map((r) => (
                <div
                  key={r.id}
                  className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-md border shadow-sm ${
                    r.category === "Present"
                      ? "bg-green-50"
                      : r.category === "Upcoming"
                      ? "bg-blue-50"
                      : "bg-gray-50"
                  }`}
                >
                  {/* Left Side */}
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <img
                      src={r.avatarUrl}
                      alt={r.guestName}
                      className="w-10 h-10 rounded-full object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-semibold truncate">
                        {r.guestName}
                      </div>
                      <div className="flex flex-wrap items-center gap-1 text-sm text-gray-600">
                        <Users className="w-4 h-4 shrink-0" />
                        {r.guests} Guests &bull;
                        <CalendarDays className="w-4 h-4 shrink-0" />
                        {r.checkIn} - {r.checkOut} &bull;
                        <div className="flex items-center gap-1">
                          <Image
                            src={
                              r.source === "Airbnb"
                                ? "/images/mini-a.png"
                                : r.source === "Booking.com"
                                ? "/images/mini-b.png"
                                : "/images/mini-d.png"
                            }
                            alt={r.source}
                            width={16}
                            height={16}
                            className="w-4 h-4 object-contain"
                          />
                          <span className="truncate">{r.source}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Side */}
                  <div className="text-left sm:text-right">
                    <span
                      className={`inline-block text-xs sm:text-sm font-medium px-3 py-1 rounded-md ${
                        statusColorMap[r.status]
                      }`}
                    >
                      {r.status}
                    </span>
                    <div className="text-sm text-gray-500 font-semibold mt-2">
                      ${r.total} total
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
