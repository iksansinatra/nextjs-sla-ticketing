"use client";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { SlaCompliance } from "@/types/sla";

interface Props {
  data: SlaCompliance;
}

const COLORS = [
  "#16a34a", // Met
  "#eab308", // Warning
  "#dc2626", // Breached
];

export default function ComplianceChart({
  data,
}: Props) {
  const chartData = [
    {
      name: "Met",
      value: data.met,
    },
    {
      name: "Warning",
      value: data.warning,
    },
    {
      name: "Breached",
      value: data.breached,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          SLA Compliance
        </CardTitle>

        <p className="text-sm text-muted-foreground">
          Overall SLA compliance across all active tickets
        </p>
      </CardHeader>

      <CardContent>

        <div className="h-[340px]">

          <ResponsiveContainer>

            <PieChart>

              <Pie
                data={chartData}
                innerRadius={85}
                outerRadius={120}
                dataKey="value"
                strokeWidth={3}
              >

                {chartData.map((_, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />
                ))}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

        <div className="grid grid-cols-3 gap-4">

          <div className="rounded-lg border p-4 text-center">

            <div className="text-sm text-muted-foreground">
              Met
            </div>

            <div className="mt-2 text-3xl font-bold text-green-600">
              {data.met}
            </div>

          </div>

          <div className="rounded-lg border p-4 text-center">

            <div className="text-sm text-muted-foreground">
              Warning
            </div>

            <div className="mt-2 text-3xl font-bold text-yellow-600">
              {data.warning}
            </div>

          </div>

          <div className="rounded-lg border p-4 text-center">

            <div className="text-sm text-muted-foreground">
              Breached
            </div>

            <div className="mt-2 text-3xl font-bold text-red-600">
              {data.breached}
            </div>

          </div>

        </div>

      </CardContent>
    </Card>
  );
}