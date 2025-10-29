import Image from "next/image";
import { Users, CalendarCheck2, CalendarX2 } from "lucide-react";

export default function Reservations() {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border">
      <h2 className="flex items-center gap-2 font-semibold text-[#414651] text-lg mb-4">
        <Image
          src="/images/r1.png"
          alt="iconreservation"
          className="w-10 h-10"
          width={20}
          height={20}
        />
        Reservations
      </h2>
      <h3 className="text-gray-500">
        Manage all your reservations, cancellations, and modifications in one
        place.
      </h3>
      <div className="space-y-4 mt-4">
        <div className="border rounded-lg p-4">
          <div className="flex justify-between items-center">
            <p className="font-medium">John Deo</p>
            <span className="text-xs bg-green-100 text-[#089206] px-2 py-1 rounded">
              New Guest
            </span>
          </div>
          <p className="flex items-center gap-2 text-sm text-gray-500">
            {" "}
            <Users className="w-4 h-4" />2 Guests
          </p>
          <div className="mt-6 space-y-1 text-sm">
            {/* Labels Row */}
            <div className="flex justify-between">
              <span className="flex items-center gap-2 bg-green-100 text-[#089206] px-2 py-1 mb-2 rounded">
                <CalendarCheck2 className="w-3 h-3" /> Check In:
              </span>
              <span className="flex items-center gap-2 bg-red-100 text-[#EF4444] px-2 py-1 mb-2 rounded">
                <CalendarX2 className="w-3 h-3" />
                Check Out:
              </span>
            </div>

            {/* Dates Row */}
            <div className="flex justify-between text-gray-600">
              <span>Sept/01/2025</span>
              <span>Sept/02/2025</span>
            </div>
          </div>
        </div>
        <div className="border rounded-lg p-4">
          <div className="flex justify-between items-center">
            <p className="font-medium">Sarah Khan</p>
            <span className="text-xs bg-yellow-50 text-[#DF9E2D] px-2 py-1 rounded">
              4 Days Remaining
            </span>
          </div>
          <p className="flex items-center gap-2 text-sm text-gray-500">
            {" "}
            <Users className="w-4 h-4" />4 Guests
          </p>
          <div className="mt-6 space-y-1 text-sm">
            {/* Labels Row */}
            <div className="flex justify-between">
              <span className="flex items-center gap-2 bg-green-100 text-[#089206] px-2 py-1 mb-2 rounded">
                <CalendarCheck2 className="w-3 h-3" /> Check In:
              </span>
              <span className="flex items-center gap-2 bg-red-100 text-[#EF4444] px-2 py-1 mb-2 rounded">
                <CalendarX2 className="w-3 h-3" />
                Check Out:
              </span>
            </div>

            {/* Dates Row */}
            <div className="flex justify-between text-gray-600">
              <span>Sept/01/2025</span>
              <span>Sept/02/2025</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
