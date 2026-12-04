"use client";

import { formatCompactValue } from "@/src/util/numbers/format-compact-money";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Label,
} from "recharts";

// const netWorthData = [
//   { month: "Jan", netWorth: 540000000, trend: 532136364 },
//   { month: "Feb", netWorth: 552000000, trend: 545018182 },
//   { month: "Mar", netWorth: 565000000, trend: 557900000 },
//   { month: "Apr", netWorth: 558000000, trend: 570781818 },
//   { month: "May", netWorth: 580000000, trend: 583663636 },
//   { month: "Jun", netWorth: 594000000, trend: 596545455 },
//   { month: "Jul", netWorth: 610000000, trend: 609427273 },
//   { month: "Aug", netWorth: 603000000, trend: 622309091 },
//   { month: "Sep", netWorth: 625000000, trend: 635190909 },
//   { month: "Oct", netWorth: 650000000, trend: 648072727 },
//   { month: "Nov", netWorth: 685000000, trend: 660954545 },
// ];

interface TrendData {
  month: string;
  total: number;
  trend?: number;
}

interface TrendChartProps {
  data: TrendData[];
  currency: string;
}


export default function MonthlyTrendChart({data, currency}: TrendChartProps) {
  return (
    <div className="h-[350px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 20, right: 20, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
          >
            <Label value="Month" position="insideBottom" offset={-10} />
          </XAxis>

          <YAxis
            axisLine={false}
            tickLine={false}
            tickFormatter={(value) =>  formatCompactValue(value)}
          >
            <Label
    value={`Total Net Worth (${currency})`}
    angle={-90}
    position="left"
    offset={0}
    style={{ textAnchor: "middle" }}
  />
          </YAxis>

          <Tooltip
            formatter={(value) => `UGX ${Number(value).toLocaleString()}`}
            labelFormatter={(label) => `Month: ${label}`}
          />

          <Line
            type="monotone"
            dataKey="total"
            stroke="#6366f1"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}