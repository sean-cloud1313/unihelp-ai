export type Role = "student" | "staff";

export interface UserSession {
  idNumber: string;
  name: string;
  initials: string;
  email: string;
  role: Role;
}

export interface ChatMessage {
  id: string;
  from: "ai" | "user";
  text: string;
  time: string;
  actions?: boolean;
  draft?: TicketDraft;
}

export type TicketUrgency = "Low" | "Standard (24–48h SLA)" | "Critical / Exam Block";

export interface TicketDraft {
  summary: string;
  title: string;
  department: string;
  category: string;
  description: string;
}

export interface Ticket {
  id: string;
  title: string;
  department: string;
  category: string;
  urgency: TicketUrgency;
  description: string;
  status: "In Progress" | "Resolved";
  submittedAt: string;
  assignedStaff?: string;
  resolvedDate?: string;
  studentName?: string;
  studentId?: string;
  aiSummary?: string;
  staffReply?: string;
}