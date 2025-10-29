"use client";

import {
  BarChart,
  Bar,
  XAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface DataPoint {
  month: string;
  value?: number;
}

interface Props {
  data: DataPoint[];
}

export default function AdvancedAnalyticsRechart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 10, bottom: 10 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
     
        <Tooltip
          contentStyle={{
            fontSize: "12px",
            borderRadius: "6px",
          }}
          labelStyle={{ display: "none" }}
        />
        <Bar
          dataKey="value"
          fill="#53CFF0"
          barSize={20}
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
