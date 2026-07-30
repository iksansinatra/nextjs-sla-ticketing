export interface SlaOverview {
  totalTickets: number;

  activeTickets: number;

  breachedTickets: number;

  escalatedTickets: number;

  compliance: number;
}

export interface SlaCompliance {
  met: number;

  warning: number;

  breached: number;

  compliance: number;
}

export interface SlaTrend {
  date: string;

  breached: number;
}

export interface SlaResponse {
  averageMinutes: number;

  targetMinutes: number;

  metPercentage: number;
}

export interface SlaResolution {
  averageMinutes: number;

  targetMinutes: number;

  metPercentage: number;
}

export interface SlaAgent {
  id: string;

  name: string;

  assigned: number;

  resolved: number;

  breached: number;

  avgResponseMinutes: number;

  avgResolutionMinutes: number;

  compliance: number;
}

export interface SlaEscalation {
  id: string;

  title: string;

  escalationLevel: number;

  escalationReason: string;

  assignedTo: string | null;

  status: string;

  escalatedAt: string;
}

export interface SlaBreach {
  ticketId: string;

  title: string;

  service: string;

  assignee: string | null;

  priority: string;

  status: string;

  slaType: string;

  dueAt: string;

  breachedAt: string;

  overdueMinutes: number;

  escalationLevel: number;
}