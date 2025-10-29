"use client";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LabelList,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

interface RevenueTrendItem {
  month: string;
  revenue: number;
}

interface RevenueChannelItem {
  name: string;
  value: number;
}

interface PropertyManagementProps {
  revenueTrendData: RevenueTrendItem[];
  revenueChannelData: RevenueChannelItem[];
}

export default function PropertyManagement({
  revenueTrendData,
  revenueChannelData,
}: PropertyManagementProps) {
  const totalRevenue = revenueChannelData.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column: Revenue Trend */}
      <div className="lg:col-span-2 flex flex-col p-4 border rounded-lg shadow-sm bg-white">
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Revenue Trend
        </h3>
        <p className="text-sm font-medium text-gray-400 mb-6">
          Monthly revenue over the past 6 months
        </p>

        {/* Responsive Bar Chart */}
        <div className="w-full h-[250px] sm:h-[350px] lg:h-[450px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueTrendData} barSize={30}>
              <CartesianGrid
                stroke="#E5E7EB"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip formatter={(val: number) => `$${val.toLocaleString()}`} />
              <Bar
                dataKey="revenue"
                fill="#53CFF0"
                radius={[10, 10, 0, 0]}
                activeBar={{ fillOpacity: 1, stroke: "none" }}
              >
                <LabelList
                  dataKey="revenue"
                  position="top"
                  formatter={(value: number) => `$${(value / 1000).toFixed(0)}k`}
                  style={{ fill: "#111827", fontSize: 12, fontWeight: 600 }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Right Column: Revenue Channels Donut Chart */}
      <div className="flex flex-col p-4 border rounded-lg shadow-sm bg-white">
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Revenue by Channel
        </h3>
        <p className="text-sm font-medium text-gray-400 mb-4">
          Monthly money comparison between platforms
        </p>

        {/* Donut Chart Centered */}
        <div className="relative flex justify-center items-center h-[220px] sm:h-[280px] lg:h-[300px] mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={revenueChannelData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius="60%"
                outerRadius="85%"
                label={false}
                labelLine={false}
              >
                {revenueChannelData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={index === 0 ? "#FD5C63" : "#273B7D"}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Center text inside donut */}
          <div className="absolute text-center pointer-events-none px-2">
            <p className="text-xs sm:text-sm text-gray-500">Revenue</p>
            <p className="text-xs sm:text-sm font-semibold text-gray-900">
              Total This Month
            </p>
            <p className="text-lg sm:text-xl font-bold text-gray-800">
              {((revenueChannelData[1].value / totalRevenue) * 100).toFixed(0)}%
            </p>
          </div>
        </div>

        {/* Platform breakdown */}
        <div className="flex flex-wrap gap-2 sm:gap-3 text-gray-700 ">
          {revenueChannelData.map((channel, index) => (
            <div
              key={channel.name}
              className="flex items-center gap-2 border border-gray-200 px-2 py-1 rounded-md"
            >
              <span
                className="inline-block w-3 h-3 rounded-full"
                style={{
                  backgroundColor: index === 0 ? "#FF6B6B" : "#2B59FF",
                }}
              ></span>
              <span className="text-xs sm:text-sm font-medium">
                {channel.name}
              </span>
            </div>
          ))}
        </div>

        {/* Separator */}
        <div className="border-b border-gray-200 my-4"></div>

        {/* Total Revenue Section */}
        <div className="space-y-2 text-xs sm:text-sm">
          <div className="flex items-center justify-between">
            <p className="text-gray-500">Total Revenue This Month</p>
            <p className="font-bold text-gray-900">
              ${totalRevenue.toLocaleString()}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-gray-500">Airbnb Revenue</p>
            <p className="font-bold text-gray-900">
              ${revenueChannelData[0].value.toLocaleString()}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-gray-500">Booking.com Revenue</p>
            <p className="font-bold text-gray-900">
              ${revenueChannelData[1].value.toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
