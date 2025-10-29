"use client";

import OverviewCard from "@/components/admin-layout/dashboard/overview-card";

export default function TodayOverview() {
  return (
    <section className="mb-8">
      <h2 className="text-lg sm:text-xl font-semibold text-[#434342] mb-4">
        Today's Overview
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <OverviewCard
          title="Check-ins Today"
          value={4}
          subtext="vs last Week"
          trend="+25%"
          icon="/images/icon-1.png"
          borderColor="border-[#2D6CDF]"
          backgroundColor="bg-sky-50"
        />
        <OverviewCard
          title="Check-outs Today"
          value={3}
          subtext="vs last Week"
          trend="Same"
          icon="/images/icon-2.png"
          borderColor="border-[#802DDF]"
          backgroundColor="bg-purple-50"
        />
        <OverviewCard
          title="Occupancy Rate"
          value="87%"
          subtext="vs last Week"
          trend="+5%"
          icon="/images/icon-3.png"
          borderColor="border-[#DF9E2D]"
          backgroundColor="bg-yellow-50"
        />
        <OverviewCard
          title="Today's Revenue"
          value="$1,458"
          subtext="vs yesterday"
          trend="+18%"
          icon="/images/icon-4.png"
          borderColor="border-[#2DDF65]"
          backgroundColor="bg-green-50"
        />
      </div>
    </section>
  );
}
