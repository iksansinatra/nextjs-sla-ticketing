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

import type { SlaAgent } from "@/types/sla";

interface Props {
  agents: SlaAgent[];
}

export default function AgentPerformanceTable({
  agents,
}: Props) {
  const sorted = [...agents].sort(
    (a, b) => b.compliance - a.compliance,
  );

  const complianceBadge = (value: number) => {
    if (value >= 95) {
      return (
        <Badge className="bg-green-600">
          {value}%
        </Badge>
      );
    }

    if (value >= 80) {
      return (
        <Badge className="bg-yellow-500">
          {value}%
        </Badge>
      );
    }

    return (
      <Badge variant="destructive">
        {value}%
      </Badge>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Agent SLA Performance
        </CardTitle>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Agent</TableHead>

              <TableHead className="text-center">
                Assigned
              </TableHead>

              <TableHead className="text-center">
                Resolved
              </TableHead>

              <TableHead className="text-center">
                Breached
              </TableHead>

              <TableHead className="text-center">
                Avg Response
              </TableHead>

              <TableHead className="text-center">
                Avg Resolution
              </TableHead>

              <TableHead className="text-center">
                Compliance
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {sorted.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center text-muted-foreground py-8"
                >
                  No agent performance data.
                </TableCell>
              </TableRow>
            ) : (
              sorted.map((agent) => (
                <TableRow key={agent.id}>
                  <TableCell className="font-medium">
                    {agent.name}
                  </TableCell>

                  <TableCell className="text-center">
                    {agent.assigned}
                  </TableCell>

                  <TableCell className="text-center text-green-600 font-medium">
                    {agent.resolved}
                  </TableCell>

                  <TableCell className="text-center text-red-600 font-medium">
                    {agent.breached}
                  </TableCell>

                  <TableCell className="text-center">
                    {agent.averageResponseMinutes} min
                  </TableCell>

                  <TableCell className="text-center">
                    {agent.averageResolutionMinutes} min
                  </TableCell>

                  <TableCell className="text-center">
                    {complianceBadge(agent.compliance)}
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