"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { SlaBreach } from "@/types/sla";

interface Props {
  breaches: SlaBreach[];
}

export default function BreachTable({
  breaches,
}: Props) {
  const priorityBadge = (priority: string) => {
    switch (priority) {
      case "HIGH":
        return (
          <Badge variant="destructive">
            HIGH
          </Badge>
        );

      case "MEDIUM":
        return (
          <Badge className="bg-yellow-500">
            MEDIUM
          </Badge>
        );

      default:
        return (
          <Badge className="bg-green-600">
            LOW
          </Badge>
        );
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          SLA Breaches
        </CardTitle>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ticket</TableHead>

              <TableHead>Type</TableHead>

              <TableHead>Priority</TableHead>

              <TableHead>Assigned</TableHead>

              <TableHead>Status</TableHead>

              <TableHead>Overdue</TableHead>

              <TableHead>Escalation</TableHead>

              <TableHead>Breached At</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {breaches.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="py-8 text-center text-muted-foreground"
                >
                  No SLA breaches 🎉
                </TableCell>
              </TableRow>
            ) : (
              breaches.map((item) => (
                <TableRow key={item.ticketId}>
                  <TableCell className="font-medium">
                    {item.ticketTitle}
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        item.type === "RESPONSE"
                          ? "secondary"
                          : "destructive"
                      }
                    >
                      {item.type}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    {priorityBadge(item.priority)}
                  </TableCell>

                  <TableCell>
                    {item.assignedTo ?? "-"}
                  </TableCell>

                  <TableCell>
                    {item.status}
                  </TableCell>

                  <TableCell className="font-semibold text-red-600">
                    {item.overdueMinutes} min
                  </TableCell>

                  <TableCell>
                    <Badge variant="outline">
                      L{item.escalationLevel}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    {new Date(
                      item.breachedAt,
                    ).toLocaleString()}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}