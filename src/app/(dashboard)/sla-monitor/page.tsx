"use client";

import { useCallback, useEffect, useState } from "react";

import {
  getOverview,
  getCompliance,
  getTrend,
  getResponse,
  getResolution,
  getAgents,
  getEscalations,
  getBreaches,
} from "@/services/sla-dashboard";

import type {
  SlaOverview,
  SlaCompliance,
  SlaTrend,
  SlaResponse,
  SlaResolution,
  SlaAgent,
  SlaEscalation,
  SlaBreach,
} from "@/types/sla";

import OverviewCards from "@/components/sla/OverviewCards";
import ComplianceChart from "@/components/sla/ComplianceChart";
import TrendChart from "@/components/sla/TrendChart";
import ResponseResolutionCards from "@/components/sla/ResponseResolutionCards";
import AgentPerformanceTable from "@/components/sla/AgentPerformanceTable";
import EscalationTable from "@/components/sla/EscalationTable";
import BreachTable from "@/components/sla/BreachTable";

export default function SlaDashboardPage() {
  const [loading, setLoading] = useState(true);

  const [overview, setOverview] = useState<SlaOverview>();

  const [compliance, setCompliance] = useState<SlaCompliance>();

  const [trend, setTrend] = useState<SlaTrend[]>([]);

  const [response, setResponse] = useState<SlaResponse>();

  const [resolution, setResolution] = useState<SlaResolution>();

  const [agents, setAgents] = useState<SlaAgent[]>([]);

  const [escalations, setEscalations] = useState<SlaEscalation[]>([]);

  const [breaches, setBreaches] = useState<SlaBreach[]>([]);

  const loadDashboard = useCallback(async () => {
    try {
      const [
        overviewData,
        complianceData,
        trendData,
        responseData,
        resolutionData,
        agentData,
        escalationData,
        breachData,
      ] = await Promise.all([
        getOverview(),
        getCompliance(),
        getTrend(),
        getResponse(),
        getResolution(),
        getAgents(),
        getEscalations(),
        getBreaches(),
      ]);

      setOverview(overviewData);

      setCompliance(complianceData);

      setTrend(trendData);

      setResponse(responseData);

      setResolution(resolutionData);

      setAgents(agentData);

      setEscalations(escalationData);

      setBreaches(breachData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();

    const interval = setInterval(loadDashboard, 30000);

    return () => clearInterval(interval);
  }, [loadDashboard]);

  if (
    loading ||
    !overview ||
    !compliance ||
    !response ||
    !resolution
  ) {
    return (
      <div className="flex h-screen items-center justify-center">
        Loading SLA Dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-8 p-8">

      <div>
        <h1 className="text-4xl font-bold">
          SLA Monitoring Dashboard
        </h1>

        <p className="mt-2 text-muted-foreground">
          Monitor compliance, response performance,
          resolution performance, escalations and SLA breaches.
        </p>
      </div>

      <OverviewCards overview={overview} />

      <div className="grid gap-6 xl:grid-cols-2">
        <ComplianceChart data={compliance} />

        <TrendChart data={trend} />
      </div>

      <ResponseResolutionCards
        response={response}
        resolution={resolution}
      />

      <AgentPerformanceTable
        agents={agents}
      />

      <EscalationTable
        escalations={escalations}
      />

      <BreachTable
        breaches={breaches}
      />

    </div>
  );
}