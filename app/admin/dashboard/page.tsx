import TodayOverview from "@/components/admin-layout/dashboard/today-overview";
import PropertyManagement from "@/components/admin-layout/dashboard/property-management";
import Reservations from "@/components/admin-layout/dashboard/reservation";
import FinancialDashboard from "@/components/admin-layout/dashboard/financial";
import AdvancedAnalytics from "@/components/admin-layout/dashboard/analytics";
import Messages from "@/components/admin-layout/dashboard/messages";
import Image from "next/image";

export default function DashboardPage() {
  return (
    <main className="p-4 sm:p-6 bg-white min-h-screen">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#434342]">
            Dashboard
          </h1>
          <p className="text-sm text-gray-500">Welcome to Rezerva</p>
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

      {/* Top sections */}
      <TodayOverview />
      <PropertyManagement />

      {/* Responsive Grid for 4 components */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 mb-6">
        <Reservations />
        <Messages />
        <FinancialDashboard />
        <AdvancedAnalytics />
      </div>
    </main>
  );
}
