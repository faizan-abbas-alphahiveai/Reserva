// components/admin-layout/dashboard/AdvancedAnalytics.tsx
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import AdvancedAnalyticsRechart from "@/components/admin-layout/dashboard/analytics-chart";

export default function AdvancedAnalytics() {
  const data = [
    { month: "Jan", value: 40 },
    { month: "", value: 50 },
    { month: "Mar", value: 45 },
    { month: "", value: 60 },
    { month: "May", value: 80 },
    { month: "", value: 55 },
    { month: "Jul", value: 70 },
    { month: "", value: 50 },
    { month: "Sep", value: 60 },
    { month: "", value: 65 },
    { month: "Nov", value: 75 },
    { month: "Dec", value: 80 },
  ];

  return (
    <div className=" p-4 rounded-xl shadow-sm border border-[#2D6CDF] bg-sky-50 relative">
      {/* Heading */}
      <h2 className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 font-semibold text-[#414651] text-lg">
          <Image
            src="/images/a11.png"
            alt="iconreservation"
            width={40}
            height={40}
            className="w-10 h-10"
          />
          Advanced Analytics
        </div>
        <ChevronRight className="w-4 h-4 text-[#DF9E2D]" />
      </h2>

      {/* Coming soon badge */}
      <span className="absolute top-4 right-4 text-xs text-orange-600 bg-orange-100 px-2 py-1 rounded">
        Coming Soon
      </span>

      {/* Description */}
      <h3 className="text-gray-500 mb-4">
        Get deep insights into your property performance and guest preferences.
      </h3>

      {/* Chart */}
      <div className="h-52">
        <AdvancedAnalyticsRechart data={data} />
      </div>
    </div>
  );
}
