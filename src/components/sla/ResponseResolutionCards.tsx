"use client";

import {
  Clock3,
  TimerReset,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type {
  SlaResponse,
  SlaResolution,
} from "@/types/sla";

interface Props {
  response: SlaResponse;
  resolution: SlaResolution;
}

function MetricCard({
  title,
  icon: Icon,
  target,
  average,
  compliance,
  breached,
  color,
}: {
  title: string;
  icon: any;
  target: number;
  average: number;
  compliance: number;
  breached: number;
  color: string;
}) {
  return (
    <Card>

      <CardHeader className="flex flex-row items-center justify-between">

        <div>

          <CardTitle>{title}</CardTitle>

          <p className="text-sm text-muted-foreground">
            SLA Performance
          </p>

        </div>

        <Icon className={`h-8 w-8 ${color}`} />

      </CardHeader>

      <CardContent>

        <div className="grid grid-cols-2 gap-4">

          <div className="rounded-lg border p-4">

            <div className="text-xs text-muted-foreground">
              Target
            </div>

            <div className="mt-1 text-2xl font-bold">
              {target} min
            </div>

          </div>

          <div className="rounded-lg border p-4">

            <div className="text-xs text-muted-foreground">
              Average
            </div>

            <div className="mt-1 text-2xl font-bold">
              {average.toFixed(1)} min
            </div>

          </div>

          <div className="rounded-lg border p-4">

            <div className="text-xs text-muted-foreground">
              Compliance
            </div>

            <div className="mt-1 text-2xl font-bold text-green-600">
              {compliance}%
            </div>

          </div>

          <div className="rounded-lg border p-4">

            <div className="text-xs text-muted-foreground">
              Breached
            </div>

            <div className="mt-1 text-2xl font-bold text-red-600">
              {breached}
            </div>

          </div>

        </div>

      </CardContent>

    </Card>
  );
}

export default function ResponseResolutionCards({
  response,
  resolution,
}: Props) {
  return (
    <div className="grid gap-6 xl:grid-cols-2">

      <MetricCard
        title="Response SLA"
        icon={Clock3}
        target={response.targetMinutes}
        average={response.averageMinutes}
        compliance={response.compliance}
        breached={response.breached}
        color="text-blue-600"
      />

      <MetricCard
        title="Resolution SLA"
        icon={TimerReset}
        target={resolution.targetMinutes}
        average={resolution.averageMinutes}
        compliance={resolution.compliance}
        breached={resolution.breached}
        color="text-purple-600"
      />

    </div>
  );
}