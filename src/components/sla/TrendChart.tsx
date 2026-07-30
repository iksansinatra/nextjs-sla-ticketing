"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
 YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { SlaTrend } from "@/types/sla";

interface Props {
  data: SlaTrend[];
}

export default function TrendChart({
  data,
}: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          SLA Breach Trend
        </CardTitle>

        <p className="text-sm text-muted-foreground">
          Daily SLA breaches during the last period
        </p>
      </CardHeader>

      <CardContent>

        <div className="h-[360px]">

          <ResponsiveContainer width="100%" height="100%">

            <AreaChart data={data}>

              <defs>

                <linearGradient
                  id="breachGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#dc2626"
                    stopOpacity={0.35}
                  />

                  <stop
                    offset="95%"
                    stopColor="#dc2626"
                    stopOpacity={0}
                  />
                </linearGradient>

              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="date"
                tick={{ fontSize: 12 }}
              />

              <YAxis
                allowDecimals={false}
              />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="breached"
                stroke="#dc2626"
                strokeWidth={3}
                fill="url(#breachGradient)"
              />

            </AreaChart>

          </ResponsiveContainer>

        </div>

      </CardContent>
    </Card>
  );
}