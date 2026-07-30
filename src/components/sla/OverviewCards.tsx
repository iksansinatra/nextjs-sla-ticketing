"use client";

import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  FileText,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { SlaOverview } from "@/types/sla";

interface Props {
  overview: SlaOverview;
}

export default function OverviewCards({
  overview,
}: Props) {
  const cards = [
    {
      title: "Total Tickets",
      value: overview.totalTickets,
      icon: FileText,
      color: "text-blue-600",
      bg: "bg-blue-100",
      description: "All monitored tickets",
    },
    {
      title: "Active Tickets",
      value: overview.activeTickets,
      icon: Clock3,
      color: "text-amber-600",
      bg: "bg-amber-100",
      description: "Open + In Progress",
    },
    {
      title: "SLA Compliance",
      value: `${overview.compliance}%`,
      icon: CheckCircle2,
      color: "text-green-600",
      bg: "bg-green-100",
      description: "Tickets meeting SLA",
    },
    {
      title: "SLA Breaches",
      value: overview.breachedTickets,
      icon: AlertTriangle,
      color: "text-red-600",
      bg: "bg-red-100",
      description: "Exceeded SLA target",
    },
    {
      title: "Escalations",
      value: overview.escalatedTickets,
      icon: AlertTriangle,
      color: "text-purple-600",
      bg: "bg-purple-100",
      description: "Escalated tickets",
    },
  ];

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <Card
            key={card.title}
            className="transition-all hover:shadow-lg"
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>

              <div
                className={`rounded-lg p-2 ${card.bg}`}
              >
                <Icon
                  className={`h-5 w-5 ${card.color}`}
                />
              </div>
            </CardHeader>

            <CardContent>
              <div className="text-3xl font-bold">
                {card.value}
              </div>

              <p className="mt-2 text-xs text-muted-foreground">
                {card.description}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}