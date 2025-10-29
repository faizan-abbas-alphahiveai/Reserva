"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface Booking {
  start: number;
  end: number;
  color: string;
}

export default function PropertyManagement() {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  const bookings: Booking[] = [
    { start: 1, end: 4, color: "bg-[#2DDF65]" },
    { start: 6, end: 9, color: "bg-[#E9BA00]" },
    { start: 13, end: 19, color: "bg-[#EF4444]" },
    { start: 28, end: 30, color: "bg-[#2DDF65]" },
  ];

  const getBookingStyle = (day: number) => {
    for (const booking of bookings) {
      if (day >= booking.start && day <= booking.end) {
        if (day === booking.start && day === booking.end) {
          return `${booking.color} rounded-lg`;
        } else if (day === booking.start) {
          return `${booking.color} rounded-l-lg`;
        } else if (day === booking.end) {
          return `${booking.color} rounded-r-lg`;
        } else {
          return `${booking.color}`;
        }
      }
    }
    return "bg-gray-100 rounded-lg";
  };

  return (
    <>
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-2">
        <h2 className="text-lg font-semibold text-[#434342]">
          Property Management
        </h2>
        <button className="text-sm border rounded-md px-4 py-1 hover:bg-gray-100">
          Monthly View
        </button>
      </div>

      <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        {/* Title */}
        <div className="flex items-center gap-2 mb-1">
          <Image
            src="/images/calendar-active.png"
            className="bg-blue-100 p-2 rounded-md"
            width={40}
            height={40}
            alt="icon"
          />
          <h2 className="text-lg font-semibold text-[#434342]">Calendar</h2>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mt-6 mb-4 text-sm">
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 bg-green-500 rounded-sm"></span> Available
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 bg-yellow-400 rounded-sm"></span> Partially
            Booked
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 bg-red-500 rounded-sm"></span> Fully Booked
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 bg-gray-300 rounded-sm"></span>{" "}
            Blocked/Unavailable
          </div>
        </div>

        {/* Calendar Controls */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={prevMonth}
            className="p-2 hover:bg-sky-100 rounded-full"
          >
            <ChevronLeft className="w-5 h-5 text-blue-300" />
          </button>
          <h3 className="text-base font-semibold text-gray-800">
            {currentMonth.toLocaleString("default", { month: "long" })} {year}
          </h3>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <ChevronRight className="w-5 h-5 text-blue-300" />
          </button>
        </div>

        {/* Days of Week */}
        <div className="hidden lg:grid grid-cols-7 text-xs font-medium text-gray-500 mb-2">
          {daysOfWeek.map((day) => (
            <div key={day} className="text-center">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="overflow-x-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 text-sm min-w-[600px]">
            {/* Empty slots before first day (only visible on lg) */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="hidden lg:block h-6" />
            ))}

            {/* Days */}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const day = i + 1;
              const cellClass = getBookingStyle(day);

              return (
                <div
                  key={day}
                  className={`flex items-center justify-center h-14 border border-gray-200 font-medium ${cellClass}`}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
