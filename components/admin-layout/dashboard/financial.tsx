import Image from "next/image";
import { ChevronRight } from "lucide-react";

export default function FinancialDashboard() {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-[#DF9E2D] bg-yellow-50">
      <div className="flex items-center justify-between mb-4">
        {/* Left side: icon + heading */}
        <div className="flex items-center gap-2">
          <Image
            src="/images/f11.png"
            alt="iconreservation"
            className="w-10 h-10"
            width={20}
            height={20}
          />
          <h2 className="font-semibold text-[#414651] text-lg">
            Financial Dashboard
          </h2>
        </div>

        {/* Right side: chevron */}
        <ChevronRight className="w-5 h-5 text-[#DF9E2D]" />
      </div>

      <h3 className="text-gray-500 mb-4 ">
        Track your earnings, expenses, and financial performance.
      </h3>
      <div className="space-y-3">
        <div>
          {/* Label and Value on the same line */}
          <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
            <p>Monthly Revenue</p>
            <p className="font-medium text-gray-800">$12,845</p>
          </div>

          {/* Progress bar with actual progress */}
          <div className="h-2 bg-gray-200 w-[85%] rounded">
            <div className="h-2 bg-[#DF9E2D] rounded w-[65%]"></div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
            <p className="text-sm text-gray-600">Occupancy</p>
            <p className="text-sm font-medium text-gray-800 mt-1">$12,845</p>
          </div>
        </div>
        <div className="h-2 bg-gray-200 w-[85%] rounded">
          <div className="h-2 bg-[#2DDF65] rounded w-[65%]"></div>
        </div>
        <div>
          <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
            <p className="text-sm text-gray-600">Weekly Revenue</p>
            <p className="text-sm font-medium text-gray-800 mt-1">$12,845</p>
          </div>
        </div>
        <div className="h-2 bg-gray-200 w-[85%] rounded">
          <div className="h-2 bg-[#802DDF] rounded w-[65%]"></div>
        </div>
      </div>
    </div>
  );
}
