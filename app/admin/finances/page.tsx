"use client";

import OverviewCard from "@/components/admin-layout/dashboard/overview-card";
import PropertyManagement from "@/components/admin-layout/finances/property-management";
import GuestsHosted from "@/components/admin-layout/finances/guest-hosted";
import RecentBookings from "@/components/admin-layout/finances/recent-bookings";

export default function FinanceDashboardPage() {
  // 🔹 Mock data (replace with API data later)
  const revenueTrendData = [
    { month: "Jan", revenue: 18000 },
    { month: "Feb", revenue: 12000 },
    { month: "Mar", revenue: 25500 },
    { month: "Apr", revenue: 21000 },
    { month: "May", revenue: 17500 },
    { month: "Jun", revenue: 14000 },
  ];

  const revenueChannelData = [
    { name: "Airbnb", value: 25805 },
    { name: "Booking.com", value: 19172 },
  ];

  const guestData = [
    { week: "Week 1", guests: 4 },
    { week: "Week 2", guests: 6 },
    { week: "Week 3", guests: 2 },
    { week: "Week 4", guests: 8 },
  ];

  const totalRevenue = 44800;

  return (
    <div className="p-4 sm:p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#414651]">
            Financial Dashboard
          </h1>
          <p className="text-sm text-gray-500">
            Track your revenue and financial performance
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10">
            <img
              src="/images/avatarr.png"
              alt="User"
              className="object-cover rounded-full w-10 h-10"
            />
            <span className="absolute top-0 right-0 w-3 h-3 bg-green-400 rounded-full"></span>
          </div>
          <div className="text-xs sm:text-sm">
            <p className="font-medium">Brooklyn Simmons</p>
            <p className="text-gray-500">brooklyn@simmons.com</p>
          </div>
        </div>
      </div>

      {/* Dropdown + Overview Cards in one row layout */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mt-6">
        {/* Left-aligned Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Room:</label>
          <select
            className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            defaultValue="Deluxe Ocean View"
          >
            <option>Deluxe Ocean View</option>
            <option>1-3 rooms</option>
            <option>3-5 rooms</option>
            <option>6-9 rooms</option>
            <option>9-12 rooms</option>
          </select>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <OverviewCard
          title="Monthly Revenue"
          value="$12,847"
          icon="/images/icon-1.png"
          borderColor="border-[#2D6CDF]"
          backgroundColor="bg-blue-50"
          trend="+12.5%"
          subtext="vs last week"
        />
        <OverviewCard
          title="ARR (Avg Room Rate)"
          value="$127"
          icon="/images/icon-5.png"
          borderColor="border-[#802DDF]"
          backgroundColor="bg-purple-50"
          trend="+5.2%"
          subtext="vs last week"
        />
        <OverviewCard
          title="RevPAR"
          value="$98"
          icon="/images/icon-6.png"
          borderColor="border-[#2DD9DF]"
          backgroundColor="bg-sky-50"
          trend="-2.1%"
          subtext="vs last week"
        />
        <OverviewCard
          title="Avg Lead Time"
          value="18 days"
          icon="/images/icon-4.png"
          borderColor="border-[#2DDF65]"
          backgroundColor="bg-green-50"
          trend="+3 days"
          subtext="vs last month"
        />
      </div>

      {/* Property Management Section */}
      <div>
        <h2 className="text-lg font-semibold text-[#414651] mb-4">
          Property Management
        </h2>
        <PropertyManagement
          revenueTrendData={revenueTrendData}
          revenueChannelData={revenueChannelData}
        />
      </div>

      {/* Guests Hosted */}
      <GuestsHosted
        data={guestData}
        totalGuests={18}
        occupancyRate={25}
        growth="+15%"
        stats={{ week: 5, month: 18, year: 215 }}
        cancellations={{ nights: 12, reservations: 3 }}
      />

      {/* Recent Bookings with horizontal scroll on mobile */}
      <div className="overflow-x-auto">
        <RecentBookings />
      </div>
    </div>
  );
}
