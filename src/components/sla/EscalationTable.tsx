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

import type { SlaEscalation } from "@/types/sla";

interface Props {
  escalations: SlaEscalation[];
}

export default function EscalationTable({
  escalations,
}: Props) {
  const levelBadge = (level: number) => {
    if (level >= 3) {
      return <Badge variant="destructive">L{level}</Badge>;
    }

    if (level === 2) {
      return (
        <Badge className="bg-orange-500">
          L2
        </Badge>
      );
    }

    return (
      <Badge className="bg-yellow-500">
        L1
      </Badge>
    );
  };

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
          SLA Escalations
        </CardTitle>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ticket</TableHead>

              <TableHead>Assigned</TableHead>

              <TableHead>Status</TableHead>

              <TableHead>Priority</TableHead>

              <TableHead>Level</TableHead>

              <TableHead>Reason</TableHead>

              <TableHead>Escalated At</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {escalations.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-8 text-center text-muted-foreground"
                >
                  No escalations.
                </TableCell>
              </TableRow>
            ) : (
              escalations.map((item) => (
                <TableRow key={item.ticketId}>
                  <TableCell className="font-medium">
                    {item.ticketTitle}
                  </TableCell>

                  <TableCell>
                    {item.assignedTo ?? "-"}
                  </TableCell>

                  <TableCell>
                    {item.status}
                  </TableCell>

                  <TableCell>
                    {priorityBadge(item.priority)}
                  </TableCell>

                  <TableCell>
                    {levelBadge(item.escalationLevel)}
                  </TableCell>

                  <TableCell>
                    {item.escalationReason}
                  </TableCell>

                  <TableCell>
                    {new Date(
                      item.escalatedAt,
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