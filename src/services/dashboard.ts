import api from "@/lib/axios";

/**
 * ==========================
 * DASHBOARD
 * ==========================
 */

export async function getDashboardOverview() {
  const { data } = await api.get("/dashboard/overview");

  return data;
}

export async function getDashboardSla() {
  const { data } = await api.get("/dashboard/sla");

  return data;
}

export async function getDashboardStatus() {
  const { data } = await api.get("/dashboard/status");

  return data;
}

export async function getDashboardPriority() {
  const { data } = await api.get("/dashboard/priority");

  return data;
}

export async function getDashboardMonthly() {
  const { data } = await api.get("/dashboard/monthly");

  return data;
}

export async function getDashboardAgents() {
  const { data } = await api.get("/dashboard/agents");

  return data;
}

/**
 * ==========================
 * REPORTS
 * ==========================
 */

export async function getReportSummary(orgId?: string) {
  const { data } = await api.get("/reports/summary", {
    params: { orgId },
  });

  return data;
}

export async function getReportPriority(orgId?: string) {
  const { data } = await api.get("/reports/priority", {
    params: { orgId },
  });

  return data;
}

export async function getReportStatus(orgId?: string) {
  const { data } = await api.get("/reports/status", {
    params: { orgId },
  });

  return data;
}

export async function getReportAgents(orgId?: string) {
  const { data } = await api.get("/reports/agents", {
    params: { orgId },
  });

  return data;
}

export async function getReportSla(orgId?: string) {
  const { data } = await api.get("/reports/sla", {
    params: { orgId },
  });

  return data;
}

export async function getReportMonthly(orgId?: string) {
  const { data } = await api.get("/reports/monthly", {
    params: { orgId },
  });

  return data;
}