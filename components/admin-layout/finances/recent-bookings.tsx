"use client";

import Image from "next/image";
import { useState } from "react";
import { Search, MoveDown } from "lucide-react";

interface Booking {
  id: number;
  guest: string;
  avatar: string;
  date: string;
  nights: number;
  channel: "Airbnb" | "Booking.com";
  channelFee: string;
  netPayout: string;
}

const mockBookings: Booking[] = [
  {
    id: 1,
    guest: "Leslie",
    avatar: "/images/avatarr.png",
    date: "October 25, 2019",
    nights: 4,
    channel: "Airbnb",
    channelFee: "$45.99",
    netPayout: "$802",
  },
  {
    id: 2,
    guest: "Lee",
    avatar: "/images/avatarr.png",
    date: "May 12, 2019",
    nights: 8,
    channel: "Booking.com",
    channelFee: "$4500",
    netPayout: "$45.99",
  },
  {
    id: 3,
    guest: "Eduardo",
    avatar: "/images/avatarr.png",
    date: "December 2, 2018",
    nights: 16,
    channel: "Booking.com",
    channelFee: "$73.02",
    netPayout: "$4500",
  },
  {
    id: 4,
    guest: "Philip",
    avatar: "/images/avatarr.png",
    date: "October 24, 2018",
    nights: 2,
    channel: "Airbnb",
    channelFee: "$783.83",
    netPayout: "$73.02",
  },
];

export default function RecentBookings() {
  const [bookings] = useState(mockBookings);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <h2 className="text-lg font-semibold text-[#414651]">
          Recent Bookings
        </h2>
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search"
            className="pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
          />
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border">
        {/* Table (scrollable on mobile) */}
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-sm">
            <thead>
              <tr className="text-left text-[#535862] border-b">
                <th className="flex items-center gap-1 py-3 px-3 whitespace-nowrap">
                  Guest <MoveDown className="w-4 h-4" />
                </th>
                <th className="py-2 px-3 whitespace-nowrap">Booking Date</th>
                <th className="py-2 px-3 whitespace-nowrap">Nights</th>
                <th className="py-2 px-3 whitespace-nowrap">Channel</th>
                <th className="py-2 px-3 whitespace-nowrap">Channel Fee</th>
                <th className="py-2 px-3 whitespace-nowrap">Net Payout</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b, idx) => (
                <tr
                  key={b.id}
                  className={`border-b ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="py-3 px-3 flex items-center gap-2 whitespace-nowrap">
                    <Image
                      src={b.avatar}
                      alt={b.guest}
                      width={28}
                      height={28}
                      className="rounded-full"
                    />
                    {b.guest}
                  </td>
                  <td className="py-2 px-3 whitespace-nowrap">{b.date}</td>
                  <td className="py-2 px-3 whitespace-nowrap">{b.nights}</td>
                  <td className="py-2 px-3 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        b.channel === "Airbnb"
                          ? "bg-red-100 text-red-600"
                          : "bg-blue-100 text-blue-600"
                      }`}
                    >
                      {b.channel}
                    </span>
                  </td>
                  <td className="py-2 px-3 whitespace-nowrap">
                    {b.channelFee}
                  </td>
                  <td className="py-2 px-3 whitespace-nowrap">
                    {b.netPayout}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer (Pagination) */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-4 text-sm text-gray-500 gap-3">
          <div className="flex gap-2">
            <button className="px-3 py-1 border rounded-md">Previous</button>
            <button className="px-3 py-1 border rounded-md">Next</button>
          </div>
          <span>Page 1 of 10</span>
        </div>
      </div>
    </div>
  );
}
