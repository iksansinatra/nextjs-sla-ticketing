import api from "@/lib/axios";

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

export async function getOverview(): Promise<SlaOverview> {
  const { data } = await api.get("/dashboard/sla/overview");

  return data;
}

export async function getCompliance(): Promise<SlaCompliance> {
  const { data } = await api.get("/dashboard/sla/compliance");

  return data;
}

export async function getTrend(): Promise<SlaTrend[]> {
  const { data } = await api.get("/dashboard/sla/trend");

  return data;
}

export async function getResponse(): Promise<SlaResponse> {
  const { data } = await api.get("/dashboard/sla/response");

  return data;
}

export async function getResolution(): Promise<SlaResolution> {
  const { data } = await api.get("/dashboard/sla/resolution");

  return data;
}

export async function getAgents(): Promise<SlaAgent[]> {
  const { data } = await api.get("/dashboard/sla/agents");

  return data;
}

export async function getEscalations(): Promise<SlaEscalation[]> {
  const { data } = await api.get("/dashboard/sla/escalations");

  return data;
}

export async function getBreaches(): Promise<SlaBreach[]> {
  const { data } = await api.get("/dashboard/sla/breaches");

  return data;
}