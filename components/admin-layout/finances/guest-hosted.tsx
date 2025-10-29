"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useState } from "react";
import { MoveUp } from "lucide-react";

interface GuestsHostedProps {
  data: { week: string; guests: number }[];
  totalGuests: number;
  occupancyRate: number;
  growth: string;
  stats: {
    week: number;
    month: number;
    year: number;
  };
  cancellations: {
    nights: number;
    reservations: number;
  };
}

export default function GuestsHosted({
  data,
  totalGuests,
  occupancyRate,
  growth,
  stats,
  cancellations,
}: GuestsHostedProps) {
  const [room, setRoom] = useState("Deluxe Ocean View");
  const [period, setPeriod] = useState("This month");

  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border w-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-[#414651]">
            Guests Hosted
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            Total number of guests you’ve welcomed
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Room Dropdown */}
          <label className="text-xs sm:text-sm font-medium text-gray-700">
            Room:
          </label>
          <select
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            className="px-2 py-1 sm:px-3 sm:py-2 border border-gray-300 rounded-md text-xs sm:text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Deluxe Ocean View</option>
            <option>1-3 rooms</option>
            <option>3-5 rooms</option>
            <option>6-9 rooms</option>
            <option>9-12 rooms</option>
          </select>
          {/* Period Dropdown */}
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="px-2 py-1 sm:px-3 sm:py-2 border border-gray-300 rounded-md text-xs sm:text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>This week</option>
            <option>This month</option>
            <option>This year</option>
          </select>
        </div>
      </div>

      {/* Top Stats */}
      <div className="flex flex-wrap items-center gap-4 mt-6 mb-4">
        {/* Guests */}
        <div className="flex items-baseline gap-1">
          <span className="text-2xl sm:text-3xl font-bold text-gray-800 mr-1">
            {totalGuests}
          </span>
          <span className="text-sm sm:text-lg font-normal text-gray-700">
            guests
          </span>
        </div>

        {/* Occupancy Rate */}
        <div className="flex items-baseline gap-1">
          <span className="text-2xl sm:text-3xl font-bold text-gray-800 mr-1">
            {occupancyRate}%
          </span>
          <span className="text-sm sm:text-lg font-normal text-gray-700">
            Occupancy Rate
          </span>
        </div>
      </div>

      {/* Growth Badge */}
      <div className="flex justify-start">
        <span className="inline-flex items-center text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
          <MoveUp className="w-3 h-3 mr-1" /> {growth} from last period
        </span>
      </div>

      {/* Chart */}
      <div className="mt-6 h-56 sm:h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="week" stroke="#6B7280" fontSize={12} />
            <YAxis stroke="#6B7280" fontSize={12} />
            <Tooltip />
            <Bar dataKey="guests" fill="#EF4444" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 text-start">
        <div className="p-3 border rounded-lg shadow-sm">
          <p className="text-sm text-gray-800">This Week</p>
          <div className="flex items-baseline gap-1">
            <span className="text-xl sm:text-2xl font-semibold text-gray-800">
              {stats.week}
            </span>
            <span className="font-semibold text-gray-500">guests</span>
          </div>
        </div>
        <div className="p-3 bg-[#FFE8E8] border border-red-400 rounded-lg shadow-sm">
          <p className="text-sm text-gray-800">This Month</p>
          <div className="flex items-baseline gap-1">
            <span className="text-xl sm:text-2xl font-semibold text-gray-800">
              {stats.month}
            </span>
            <span className="font-semibold text-gray-500">guests</span>
          </div>
        </div>
        <div className="p-3 border rounded-lg shadow-sm">
          <p className="text-sm text-gray-800">This Year</p>
          <div className="flex items-baseline gap-1">
            <span className="text-xl sm:text-2xl font-semibold text-gray-800">
              {stats.year}
            </span>
            <span className="font-semibold text-gray-500">guests</span>
          </div>
        </div>
      </div>

      {/* Cancellation Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <div className="bg-red-50 border border-red-300 rounded-lg p-4 sm:p-6 text-center">
          <p className="text-3xl sm:text-4xl font-bold text-black">
            {cancellations.nights}
          </p>
          <p className="text-gray-600 text-xs sm:text-sm">Nights Cancelled</p>
        </div>
        <div className="bg-blue-50 border border-blue-300 rounded-lg p-4 sm:p-6 text-center">
          <p className="text-3xl sm:text-4xl font-bold text-black">
            {cancellations.reservations}
          </p>
          <p className="text-gray-600 text-xs sm:text-sm">
            Reservations Cancelled
          </p>
        </div>
      </div>
    </div>
  );
}
