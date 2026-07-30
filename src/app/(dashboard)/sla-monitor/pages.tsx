"use client";

import { useEffect, useState } from "react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import { getTickets } from "@/services/tickets";

type Ticket = {
  id: string;
  title: string;
  status: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  isBreached: boolean;
  slaDueAt?: string;
  requester?: {
    email: string;
  };
  assignedTo?: {
    email: string;
  };
};

export default function SlaMonitorPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const loadTickets = async () => {
      try {
        const data = await getTickets();

        console.log("Tickets:", data);

        setTickets(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadTickets();

    const interval = setInterval(loadTickets, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      forceUpdate((v) => v + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (loading) {
    return <div className="p-8">Loading SLA Monitor...</div>;
  }

  const now = new Date();

  const healthy = tickets.filter((ticket) => {
    if (ticket.isBreached || !ticket.slaDueAt) return false;

    const due = new Date(ticket.slaDueAt);

    return due.getTime() - now.getTime() > 60 * 60 * 1000;
  });

  const warning = tickets.filter((ticket) => {
    if (ticket.isBreached || !ticket.slaDueAt) return false;

    const due = new Date(ticket.slaDueAt);

    const remaining = due.getTime() - now.getTime();

    return remaining > 0 && remaining <= 60 * 60 * 1000;
  });

  const breached = tickets.filter((ticket) => ticket.isBreached);

  const healthData = [
    {
      name: "Healthy",
      value: healthy.length,
    },
    {
      name: "Warning",
      value: warning.length,
    },
    {
      name: "Breached",
      value: breached.length,
    },
  ];

  const priorityData = [
    {
      name: "LOW",
      value: tickets.filter((t) => t.priority === "LOW").length,
    },
    {
      name: "MEDIUM",
      value: tickets.filter((t) => t.priority === "MEDIUM").length,
    },
    {
      name: "HIGH",
      value: tickets.filter((t) => t.priority === "HIGH").length,
    },
  ];

  const statusData = [
    {
      name: "OPEN",
      value: tickets.filter((t) => t.status === "OPEN").length,
    },
    {
      name: "IN PROGRESS",
      value: tickets.filter((t) => t.status === "IN_PROGRESS").length,
    },
    {
      name: "RESOLVED",
      value: tickets.filter((t) => t.status === "RESOLVED").length,
    },
    {
      name: "CLOSED",
      value: tickets.filter((t) => t.status === "CLOSED").length,
    },
  ];

  const COLORS = [
    "#22c55e", // green
    "#facc15", // yellow
    "#ef4444", // red
  ];

  function renderHealth(ticket: Ticket) {
    if (ticket.isBreached) {
      return (
        <span className="rounded-full bg-red-100 px-3 py-1 text-red-700">
          Breached
        </span>
      );
    }

    if (!ticket.slaDueAt) {
      return (
        <span className="rounded-full bg-zinc-100 px-3 py-1">Unknown</span>
      );
    }

    const diff = new Date(ticket.slaDueAt).getTime() - Date.now();

    if (diff <= 3600000) {
      return (
        <span className="rounded-full bg-yellow-100 px-3 py-1 text-yellow-700">
          Warning
        </span>
      );
    }

    return (
      <span className="rounded-full bg-green-100 px-3 py-1 text-green-700">
        Healthy
      </span>
    );
  }

  function getRemaining(ticket: Ticket) {
    if (!ticket.slaDueAt) return "-";

    const diff = new Date(ticket.slaDueAt).getTime() - Date.now();

    if (ticket.isBreached) return "Expired";

    const hours = Math.floor(diff / 3600000);

    const mins = Math.floor((diff % 3600000) / 60000);

    return `${hours}h ${mins}m`;
  }

  function renderPriority(priority: Ticket["priority"]) {
    switch (priority) {
      case "LOW":
        return (
          <span className="rounded-full bg-green-100 px-3 py-1 text-green-700">
            LOW
          </span>
        );

      case "MEDIUM":
        return (
          <span className="rounded-full bg-yellow-100 px-3 py-1 text-yellow-700">
            MEDIUM
          </span>
        );

      case "HIGH":
        return (
          <span className="rounded-full bg-red-100 px-3 py-1 text-red-700">
            HIGH
          </span>
        );
    }
  }

  const sortedTickets = [...tickets].sort((a, b) => {
    if (a.isBreached && !b.isBreached) return -1;

    if (!a.isBreached && b.isBreached) return 1;

    return (
      new Date(a.slaDueAt ?? "").getTime() -
      new Date(b.slaDueAt ?? "").getTime()
    );
  });

  const upcomingTickets = [...tickets]
    .filter(
      (ticket) =>
        !ticket.isBreached &&
        ticket.status !== "RESOLVED" &&
        ticket.status !== "CLOSED" &&
        ticket.slaDueAt,
    )
    .sort(
      (a, b) =>
        new Date(a.slaDueAt!).getTime() - new Date(b.slaDueAt!).getTime(),
    )
    .slice(0, 5);

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-4xl font-bold">SLA Monitor</h1>

      <p className="text-zinc-500">Monitor SLA health in real time.</p>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="grid gap-6 lg:grid-cols-2">
          <div
            className="
    rounded-xl
    border
    p-5
  "
          >
            <h2 className="text-xl font-semibold">Ticket Health</h2>

            <p className="text-sm text-zinc-500 mb-4">Current SLA condition</p>

            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={healthData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                    label
                  >
                    {healthData.map((_, index) => (
                      <Cell key={index} fill={COLORS[index]} />
                    ))}
                  </Pie>

                  <Tooltip />

                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border p-5">
            <h2 className="text-xl font-semibold">Priority Distribution</h2>

            <p className="mb-4 text-sm text-zinc-500">
              Current ticket priorities
            </p>

            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={priorityData}>
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="name" />

                  <YAxis allowDecimals={false} />

                  <Tooltip />

                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {priorityData.map((_, index) => (
                      <Cell
                        key={index}
                        fill={["#22c55e", "#eab308", "#ef4444"][index]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border p-5">
            <h2 className="text-xl font-semibold">Ticket Status</h2>

            <p className="mb-4 text-sm text-zinc-500">Workflow overview</p>

            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statusData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis type="number" allowDecimals={false} />

                  <YAxis type="category" dataKey="name" />

                  <Tooltip />

                  <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                    {statusData.map((_, index) => (
                      <Cell
                        key={index}
                        fill={
                          ["#3b82f6", "#f59e0b", "#22c55e", "#6b7280"][index]
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">
                  Upcoming SLA Deadlines
                </h2>

                <p className="text-sm text-zinc-500">
                  Tickets requiring immediate attention
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {upcomingTickets.length === 0 ? (
                <div className="rounded-lg border border-dashed p-8 text-center text-zinc-500">
                  No upcoming SLA deadlines 🎉
                </div>
              ) : (
                upcomingTickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="flex items-center justify-between rounded-lg border p-4"
                  >
                    <div>
                      <div className="font-medium">{ticket.title}</div>

                      <div className="mt-1 text-sm text-zinc-500">
                        {ticket.status}
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-semibold">
                        {getRemaining(ticket)}
                      </div>

                      {renderPriority(ticket.priority)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
        <div className="grid gap-4">
          <div className="rounded-xl border p-5">
            <p className="text-sm text-zinc-500">Total Tickets</p>

            <h2 className="text-3xl font-bold">{tickets.length}</h2>
          </div>

          <div className="rounded-xl border border-green-300 bg-green-50 p-5">
            <p className="text-sm text-green-700">Healthy</p>

            <h2 className="text-3xl font-bold text-green-700">
              {healthy.length}
            </h2>
          </div>

          <div className="rounded-xl border border-yellow-300 bg-yellow-50 p-5">
            <p className="text-sm text-yellow-700">Warning</p>

            <h2 className="text-3xl font-bold text-yellow-700">
              {warning.length}
            </h2>
          </div>

          <div className="rounded-xl border border-red-300 bg-red-50 p-5">
            <p className="text-sm text-red-700">Breached</p>

            <h2 className="text-3xl font-bold text-red-700">
              {breached.length}
            </h2>
          </div>
        </div>
      </div>
      <div className="rounded-xl border overflow-hidden">
        <table className="w-full">
          <thead
            className="border-b"
            style={{
              backgroundColor: "var(--card)",
              borderColor: "var(--border)",
            }}
          >
            <tr>
              <th className="p-3 text-left">Title</th>

              <th className="p-3">Priority</th>

              <th className="p-3">Status</th>

              <th className="p-3">Due</th>

              <th className="p-3">Remaining</th>

              <th className="p-3">Health</th>
            </tr>
          </thead>

          <tbody>
            {sortedTickets.map((ticket) => (
              <tr key={ticket.id} className="border-t">
                <td className="p-3">{ticket.title}</td>

                <td className="p-3">{renderPriority(ticket.priority)}</td>

                <td className="p-3">{ticket.status}</td>

                <td className="p-3">
                  {ticket.slaDueAt
                    ? new Date(ticket.slaDueAt).toLocaleString()
                    : "-"}
                </td>

                <td className="p-3">{getRemaining(ticket)}</td>

                <td className="p-3">{renderHealth(ticket)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
