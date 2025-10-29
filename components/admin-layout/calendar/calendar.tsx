"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { ReservationDialog } from "@/components/admin-layout/calendar/reservation";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface Booking {
  id: number;
  guest: string;
  source: "Airbnb" | "Booking.com";
  start: string; // YYYY-MM-DD
  end: string; // YYYY-MM-DD
  room: string; // which room this booking is for
}

interface CalendarProps {
  bookings: Booking[];
  rooms: string[];
  onCreateReservation?: () => void;
}

export default function Calendar({
  bookings,
  rooms,
  onCreateReservation,
}: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedRoom, setSelectedRoom] = useState<string | undefined>(
    rooms[0]
  );
  const [selectedView, setSelectedView] = useState<string | undefined>(
    undefined
  );
  const [openDialog, setOpenDialog] = useState(false);

  const month = currentMonth.getMonth();
  const year = currentMonth.getFullYear();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <>
      {/* ---------------- Top Filters ---------------- */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-6">
        {/* Rooms dropdown */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <h3 className="text-sm font-medium text-gray-700">Rooms:</h3>
          <Select value={selectedView} onValueChange={setSelectedView}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Deluxe Ocean View" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="deluxe">Deluxe Ocean View</SelectItem>
              <SelectItem value="suite">Suite Sea View</SelectItem>
              <SelectItem value="single">Single Suite View</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* View type dropdown */}
        <Select>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Multi View" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="day">Single View</SelectItem>
            <SelectItem value="week">Multi View</SelectItem>
            <SelectItem value="month">Weekly View</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* ---------------- Calendar Header ---------------- */}
      <div className="bg-white p-4 rounded-xl shadow-sm border">
        <div className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
          {/* Month navigation */}
          <div className="flex items-center gap-3">
            <h2 className="flex items-center gap-2 font-semibold text-gray-800 text-lg">
              <CalendarDays className="w-4 h-4" />
              {currentMonth.toLocaleString("default", { month: "long" })} {year}
            </h2>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={prevMonth}>
                <ChevronLeft />
              </Button>
              <Button variant="outline" size="icon" onClick={nextMonth}>
                <ChevronRight />
              </Button>
            </div>
          </div>

          {/* Sources + Create Reservation */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1 text-sm text-gray-500">
              <span className="w-3 h-3 bg-[#FD5C63] rounded-sm" /> Airbnb
            </span>
            <span className="flex items-center gap-1 text-sm text-gray-500">
              <span className="w-3 h-3 bg-[#273B7D] rounded-sm" /> Booking.com
            </span>

            {onCreateReservation && (
              <Button
                className="bg-[#53CFF0] text-black hover:bg-[#3ab8db]"
                onClick={() => setOpenDialog(true)}
              >
                Create Reservation
              </Button>
            )}
          </div>
        </div>

        {/* ---------------- Rooms + Calendar ---------------- */}
        <div className="grid grid-cols-1 md:grid-cols-[200px,1fr] gap-2 mt-6">
          {/* Left header → Rooms label */}
          <div className="text-lg font-semibold text-black">Rooms</div>

          {/* Top header → Days of week */}
          <div className="grid grid-cols-7 text-center text-sm text-gray-500 mb-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          {/* Room row */}
          <div className="py-4 pr-2 text-sm font-medium text-gray-700">
            {selectedRoom}
          </div>

          <div
            className="relative grid grid-cols-7 gap-1"
            style={{ gridAutoRows: "minmax(60px, auto)" }}
          >
            {/* Day cells */}
            {daysArray.map((day) => (
              <div
                key={`${selectedRoom}-${day}`}
                className="border rounded-lg text-xs flex items-start justify-start p-1"
              >
                <span className="font-medium text-gray-700">{day}</span>
              </div>
            ))}

            {/* Bookings */}
            {bookings
              .filter((b) => b.room === selectedRoom)
              .map((b) => {
                const startDate = new Date(b.start);
                const endDate = new Date(b.end);

                const startDay = Math.max(
                  1,
                  startDate.getMonth() === month ? startDate.getDate() : 1
                );
                const endDay = Math.min(
                  daysInMonth,
                  endDate.getMonth() === month ? endDate.getDate() : daysInMonth
                );

                return (
                  <div
                    key={b.id}
                    className={`absolute top-[30%] h-6 flex items-center rounded text-white text-xs px-2 truncate ${
                      b.source === "Airbnb" ? "bg-[#FD5C63]" : "bg-[#273B7D]"
                    }`}
                    style={{
                      gridColumnStart: startDay,
                      gridColumnEnd: endDay + 1,
                    }}
                  >
                    {b.guest} ({b.source})
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* ---------------- Reservation Dialog ---------------- */}
      <ReservationDialog open={openDialog} onOpenChange={setOpenDialog} />
    </>
  );
}
