import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Bell,
  Bot,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  LogOut,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  UserCheck,
} from "lucide-react";
import type { Ticket, UserSession } from "../types/unihelp";

const STAFF_MEMBERS = ["M. Santos", "R. Mendoza", "A. Reyes", "K. Villanueva"];

type FilterTab = "all" | "open" | "critical" | "resolved";

function generateAiStaffDraft(ticket: Ticket): string {
  const student = ticket.studentName ?? "Juan Dela Cruz";
  const lower = `${ticket.title} ${ticket.category} ${ticket.description}`.toLowerCase();

  if (lower.includes("classroom") || lower.includes("g-suite")) {
    return `Hi ${student}, we have verified your @unc.edu.ph G-Suite permissions and refreshed your Google Classroom directory sync. Please sign out and sign back in using your official UNC email, then re-enter your class code. Let us know if you still experience any access issues.`;
  }

  if (lower.includes("wifi") || lower.includes("network")) {
    return `Hi ${student}, your RADIUS campus WiFi credentials for UNC-Student have been reset. Please forget the network on your device and reconnect using your Student ID Number and portal password (PEAP / MSCHAPV2).`;
  }

  if (lower.includes("clearance") || lower.includes("transcript") || lower.includes("tor")) {
    return `Hi ${student}, your academic record and clearance request has been verified by our office. You may now proceed to the next step in your Student Portal or claim your document at the Registrar's Window during office hours.`;
  }

  if (lower.includes("tuition") || lower.includes("balance") || lower.includes("billing")) {
    return `Hi ${student}, we have reconciled your recent payment against your Student Accounting ledger. Your updated assessment balance is now reflected in your UNC Student Portal.`;
  }

  return `Hi ${student}, thank you for reaching out to UNC Support. We have reviewed your concern regarding "${ticket.title}" and applied the necessary updates to your account. Please check your portal and reply if further assistance is needed.`;
}

interface AdminPortalProps {
  session: UserSession;
  tickets: Ticket[];
  onUpdateTicket: (updated: Ticket) => void;
  onLogout: () => void;
  onNotify: (message: string) => void;
}

export default function AdminPortal({
  session,
  tickets,
  onUpdateTicket,
  onLogout,
  onNotify,
}: AdminPortalProps) {
  const [search, setSearch] = useState("");
  const [filterTab, setFilterTab] = useState<FilterTab>("all");
  const [selectedId, setSelectedId] = useState<string>(tickets[0]?.id ?? "");
  const [replyDraft, setReplyDraft] = useState("");
  const [assignedStaff, setAssignedStaff] = useState("M. Santos");
  const [panel, setPanel] = useState<"notifications" | "profile" | null>(null);

  const openTickets = useMemo(
    () => tickets.filter((t) => t.status === "In Progress"),
    [tickets]
  );
  const criticalTickets = useMemo(
    () => openTickets.filter((t) => t.urgency === "Critical / Exam Block"),
    [openTickets]
  );
  const assignedToMe = useMemo(
    () => openTickets.filter((t) => (t.assignedStaff ?? "M. Santos") === session.name),
    [openTickets, session.name]
  );
  const resolvedTickets = useMemo(
    () => tickets.filter((t) => t.status === "Resolved"),
    [tickets]
  );

  const filteredTickets = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tickets.filter((ticket) => {
      if (filterTab === "open" && ticket.status !== "In Progress") return false;
      if (
        filterTab === "critical" &&
        (ticket.status !== "In Progress" || ticket.urgency !== "Critical / Exam Block")
      ) {
        return false;
      }
      if (filterTab === "resolved" && ticket.status !== "Resolved") return false;

      if (!query) return true;
      return (
        ticket.id.toLowerCase().includes(query) ||
        ticket.title.toLowerCase().includes(query) ||
        ticket.department.toLowerCase().includes(query) ||
        (ticket.studentName ?? "Juan Dela Cruz").toLowerCase().includes(query)
      );
    });
  }, [tickets, filterTab, search]);

  const activeTicket = useMemo(
    () =>
      filteredTickets.find((t) => t.id === selectedId) ??
      filteredTickets[0] ??
      tickets[0] ??
      null,
    [filteredTickets, selectedId, tickets]
  );

  useEffect(() => {
    if (activeTicket) {
      setReplyDraft(activeTicket.staffReply ?? "");
      setAssignedStaff(activeTicket.assignedStaff ?? "M. Santos");
    }
  }, [activeTicket?.id]);

  function handleSaveUpdate() {
    if (!activeTicket) return;
    onUpdateTicket({
      ...activeTicket,
      assignedStaff,
      staffReply: replyDraft.trim() || activeTicket.staffReply,
    });
    onNotify(`Updated ${activeTicket.id} and assigned to ${assignedStaff}.`);
  }

  function handleResolveTicket() {
    if (!activeTicket) return;
    const finalReply =
      replyDraft.trim() ||
      generateAiStaffDraft(activeTicket);

    onUpdateTicket({
      ...activeTicket,
      status: "Resolved",
      assignedStaff,
      staffReply: finalReply,
      resolvedDate: "Today",
    });
    setReplyDraft(finalReply);
    onNotify(`${activeTicket.id} marked as Resolved. Student tracker updated.`);
  }

  function handleReopenTicket() {
    if (!activeTicket) return;
    onUpdateTicket({
      ...activeTicket,
      status: "In Progress",
      resolvedDate: undefined,
    });
    onNotify(`${activeTicket.id} reopened and returned to active queue.`);
  }

  return (
    <div className="min-h-dvh bg-[#f8fafc] text-[#0f172a]">
      {/* Admin Sticky Topbar */}
      <header className="sticky top-0 z-20 flex min-h-16 flex-wrap items-center gap-4 border-b border-[#e2e8f0] bg-white px-4 py-2.5 lg:px-6">
        <div className="flex items-center gap-2.5">
          <div className="relative size-9 shrink-0 overflow-hidden rounded-[10px] border border-[#fecaca] bg-[#fef2f2]">
            <img
              src="/assets/3ccf0.png"
              alt="UNC seal"
              className="size-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <strong className="text-[15px] font-bold leading-[18px] tracking-[-0.3px]">
              UniHelp AI
            </strong>
            <span className="text-[10px] font-semibold tracking-[0.6px] text-[#94a3b8]">
              UNC ICT DEPARTMENT
            </span>
          </div>
          <span className="rounded-md border border-[#fecaca] bg-[#8b0000] px-2 py-0.5 text-[10px] font-bold tracking-[0.5px] text-white">
            ADMIN PORTAL
          </span>
        </div>

        {/* Search Input */}
        <div className="relative order-3 w-full md:order-2 md:mx-auto md:max-w-[440px] md:flex-1">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ticket ID, student name, or department..."
            aria-label="Search tickets"
            className="h-10 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] pl-9 pr-3.5 text-[13px] text-[#0f172a] outline-none transition placeholder:text-[#94a3b8] focus:border-[#8b0000] focus:bg-white"
          />
        </div>

        {/* Account & Quick Switch Controls */}
        <div className="order-2 ml-auto flex items-center gap-2 md:order-3 md:ml-0">
          <div className="relative">
            <button
              type="button"
              aria-label="Notifications"
              onClick={() => setPanel(panel === "notifications" ? null : "notifications")}
              className="relative grid size-9 place-items-center rounded-lg border border-[#e2e8f0] bg-white hover:bg-[#f8fafc]"
            >
              <Bell size={18} className="text-[#475569]" />
              {openTickets.length > 0 && (
                <span className="absolute right-1.5 top-1.5 size-2 rounded-full border border-white bg-[#8b0000]" />
              )}
            </button>
            {panel === "notifications" && (
              <div className="popover notification-popover">
                <b>Queue Alerts</b>
                <p>
                  {openTickets.length} active ticket{openTickets.length === 1 ? "" : "s"} awaiting
                  specialist resolution.
                </p>
                <small>Live sync enabled</small>
              </div>
            )}
          </div>

          <span className="mx-1 hidden h-7 w-px bg-[#e2e8f0] sm:block" />

          <div className="relative">
            <button
              type="button"
              onClick={() => setPanel(panel === "profile" ? null : "profile")}
              className="flex items-center gap-2 rounded-[10px] border border-[#e2e8f0] bg-white py-1.5 pl-1.5 pr-2.5 text-left hover:bg-[#f8fafc]"
            >
              <span className="grid size-7 place-items-center rounded-full border border-[#fecaca] bg-[#fef2f2] text-[10px] font-bold text-[#8b0000]">
                {session.initials}
              </span>
              <span className="hidden flex-col sm:flex">
                <b className="text-xs font-semibold leading-3.5">{session.name}</b>
                <small className="text-[10px] text-[#94a3b8]">ID: {session.idNumber}</small>
              </span>
              <ChevronDown size={14} className="text-[#64748b]" />
            </button>

            {panel === "profile" && (
              <div className="popover profile-popover">
                <button
                  type="button"
                  onClick={() => {
                    setPanel(null);
                    onNotify(`Logged in as ${session.name} (${session.email})`);
                  }}
                >
                  Staff profile
                </button>
                <button type="button" onClick={onLogout}>
                  Sign out / Switch role
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onLogout}
            title="Sign out to switch between Student & Admin"
            className="flex h-9 items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-white px-3 text-xs font-semibold text-[#475569] transition hover:border-[#fecaca] hover:bg-[#fef2f2] hover:text-[#8b0000]"
          >
            <LogOut size={14} />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="mx-auto max-w-[1440px] p-4 lg:p-6">
        {/* KPI Strip */}
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-[0.5px] text-[#64748b]">
                OPEN QUEUE
              </span>
              <Clock size={15} className="text-[#8b0000]" />
            </div>
            <p className="mt-2 text-2xl font-extrabold text-[#8b0000]">{openTickets.length}</p>
            <span className="text-[11px] text-[#94a3b8]">Awaiting resolution</span>
          </div>

          <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-[0.5px] text-[#64748b]">
                CRITICAL / EXAM BLOCK
              </span>
              <AlertTriangle size={15} className="text-[#d97706]" />
            </div>
            <p className="mt-2 text-2xl font-extrabold text-[#0f172a]">{criticalTickets.length}</p>
            <span className="text-[11px] text-[#94a3b8]">High-priority SLA</span>
          </div>

          <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-[0.5px] text-[#64748b]">
                ASSIGNED TO ME
              </span>
              <UserCheck size={15} className="text-[#0284c7]" />
            </div>
            <p className="mt-2 text-2xl font-extrabold text-[#0f172a]">{assignedToMe.length}</p>
            <span className="text-[11px] text-[#94a3b8]">Specialist: {session.name}</span>
          </div>

          <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-[0.5px] text-[#64748b]">
                RESOLVED TOTAL
              </span>
              <CheckCircle2 size={15} className="text-[#16a34a]" />
            </div>
            <p className="mt-2 text-2xl font-extrabold text-[#166534]">{resolvedTickets.length}</p>
            <span className="text-[11px] text-[#94a3b8]">Closed student tickets</span>
          </div>
        </section>

        {/* Two-Column Triage Workspace */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[420px_minmax(0,1fr)]">
          {/* Left Column: Ticket Queue */}
          <section className="flex flex-col rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            <div className="flex items-center justify-between">
              <h1 className="text-sm font-bold tracking-[-0.14px] text-[#0f172a]">
                Support Ticket Queue
              </h1>
              <span className="rounded-md bg-[#f1f5f9] px-2 py-0.5 text-[11px] font-semibold text-[#475569]">
                {filteredTickets.length} shown
              </span>
            </div>

            {/* Filter Pills */}
            <div className="mt-3 flex flex-wrap gap-1.5 border-b border-[#f1f5f9] pb-3">
              {(
                [
                  ["all", `All (${tickets.length})`],
                  ["open", `In Progress (${openTickets.length})`],
                  ["critical", `Critical (${criticalTickets.length})`],
                  ["resolved", `Resolved (${resolvedTickets.length})`],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilterTab(key)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    filterTab === key
                      ? "bg-[#8b0000] text-white"
                      : "bg-[#f8fafc] text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#0f172a]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Queue List */}
            <div className="mt-3 flex max-h-[600px] flex-col gap-2.5 overflow-y-auto pr-0.5">
              {filteredTickets.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#e2e8f0] p-8 text-center text-xs text-[#94a3b8]">
                  No tickets match your current filter.
                </div>
              ) : (
                filteredTickets.map((ticket) => {
                  const isSelected = activeTicket?.id === ticket.id;
                  const isOpen = ticket.status === "In Progress";

                  return (
                    <button
                      key={ticket.id}
                      type="button"
                      onClick={() => setSelectedId(ticket.id)}
                      className={`w-full rounded-xl border p-3.5 text-left transition ${
                        isSelected
                          ? "border-[#8b0000] border-l-[3px] bg-[#fef2f2]/30 shadow-xs"
                          : "border-[#e2e8f0] bg-white hover:bg-[#f8fafc]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <code className="font-['Cousine'] text-xs font-bold text-[#0f172a]">
                          {ticket.id}
                        </code>
                        {isOpen ? (
                          <span className="progress-badge">
                            <i /> In Progress
                          </span>
                        ) : (
                          <span className="status-badge">
                            <i /> Resolved
                          </span>
                        )}
                      </div>

                      <p className="mt-1.5 text-[13px] font-semibold leading-[18px] text-[#0f172a]">
                        {ticket.title}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748b]">
                        <span>
                          {ticket.studentName ?? "Juan Dela Cruz"} ·{" "}
                          {ticket.studentId ?? "2026-01892"}
                        </span>
                        <span className="text-[10px] text-[#94a3b8]">{ticket.submittedAt}</span>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="rounded border border-[#e2e8f0] bg-[#f8fafc] px-2 py-0.5 text-[10px] font-semibold text-[#64748b]">
                          {ticket.department}
                        </span>
                        {ticket.urgency === "Critical / Exam Block" && (
                          <span className="rounded border border-[#fecaca] bg-[#fef2f2] px-2 py-0.5 text-[10px] font-bold text-[#8b0000]">
                            Critical SLA
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </section>

          {/* Right Column: Ticket Triage & Resolution Workspace */}
          <section className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] lg:p-6">
            {activeTicket ? (
              <div className="flex flex-col gap-5">
                {/* Ticket Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f1f5f9] pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <code className="rounded bg-[#f1f5f9] px-2 py-0.5 font-['Cousine'] text-xs font-bold text-[#0f172a]">
                        {activeTicket.id}
                      </code>
                      {activeTicket.status === "In Progress" ? (
                        <span className="progress-badge">
                          <i /> In Progress
                        </span>
                      ) : (
                        <span className="status-badge">
                          <i /> Resolved
                        </span>
                      )}
                      <span className="rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-2 py-0.5 text-[11px] font-semibold text-[#475569]">
                        {activeTicket.urgency}
                      </span>
                    </div>

                    <h2 className="mt-2 text-lg font-bold tracking-[-0.3px] text-[#0f172a]">
                      {activeTicket.title}
                    </h2>

                    <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#64748b]">
                      <span>
                        Student:{" "}
                        <strong className="font-semibold text-[#334155]">
                          {activeTicket.studentName ?? "Juan Dela Cruz"}
                        </strong>{" "}
                        ({activeTicket.studentId ?? "2026-01892"})
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Building2 size={12} />
                        {activeTicket.department} ({activeTicket.category})
                      </span>
                    </p>
                  </div>

                  {/* Specialist Assignment */}
                  <label className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold tracking-[0.6px] text-[#94a3b8]">
                      ASSIGNED SPECIALIST
                    </span>
                    <select
                      value={assignedStaff}
                      onChange={(e) => setAssignedStaff(e.target.value)}
                      className="h-9 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs font-semibold text-[#0f172a] outline-none focus:border-[#8b0000]"
                    >
                      {STAFF_MEMBERS.map((staff) => (
                        <option key={staff} value={staff}>
                          {staff}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {/* AI Triage Summary */}
                <div className="flex items-start gap-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
                  <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#bae6fd] bg-[#e0f2fe] text-[#0284c7]">
                    <Bot size={17} />
                  </div>
                  <div className="text-xs leading-[19px] text-[#475569]">
                    <strong className="font-semibold text-[#0f172a]">
                      UniHelp AI Triage Summary:{" "}
                    </strong>
                    {activeTicket.aiSummary ??
                      `Auto-categorized under ${activeTicket.category} for ${activeTicket.department}. Student attempted initial troubleshooting before escalating via portal ticket.`}
                  </div>
                </div>

                {/* Student Concern Description */}
                <div>
                  <h3 className="text-[11px] font-bold tracking-[0.7px] text-[#94a3b8]">
                    STUDENT INQUIRY DETAILS
                  </h3>
                  <div className="mt-2 rounded-xl border border-[#e2e8f0] bg-white p-4 text-[13px] leading-[21px] text-[#334155]">
                    {activeTicket.description}
                  </div>
                </div>

                {/* Staff Resolution Composer */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="staff-resolution-box"
                      className="text-[11px] font-bold tracking-[0.7px] text-[#94a3b8]"
                    >
                      OFFICIAL STAFF RESPONSE &amp; RESOLUTION NOTE
                    </label>
                    <button
                      type="button"
                      onClick={() => setReplyDraft(generateAiStaffDraft(activeTicket))}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#fecaca] bg-[#fef2f2] px-2.5 py-1 text-[11px] font-semibold text-[#8b0000] transition hover:bg-[#fee2e2]"
                    >
                      <Sparkles size={12} />
                      Generate AI Suggested Reply
                    </button>
                  </div>

                  <textarea
                    id="staff-resolution-box"
                    rows={4}
                    value={replyDraft}
                    onChange={(e) => setReplyDraft(e.target.value)}
                    placeholder="Write resolution steps or status update for the student..."
                    className="mt-2 w-full resize-y rounded-xl border border-[#cbd5e1] bg-white p-3.5 text-[13px] leading-[20px] text-[#0f172a] outline-none transition focus:border-[#8b0000] focus:ring-2 focus:ring-[#8b0000]/10"
                  />
                </div>

                {/* Action Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#f1f5f9] pt-4">
                  {activeTicket.status === "In Progress" ? (
                    <>
                      <button
                        type="button"
                        onClick={handleSaveUpdate}
                        className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#e2e8f0] bg-white px-4 text-xs font-semibold text-[#334155] transition hover:bg-[#f8fafc]"
                      >
                        <Send size={13} />
                        Save Progress Update
                      </button>

                      <button
                        type="button"
                        onClick={handleResolveTicket}
                        className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#8b0000] px-5 text-xs font-bold text-white shadow-[0_1px_2px_rgba(139,0,0,0.25)] transition hover:bg-[#580000]"
                      >
                        <CheckCircle2 size={14} />
                        Resolve Ticket &amp; Notify Student
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166534]">
                        <CheckCircle2 size={15} className="text-[#16a34a]" />
                        Resolved ({activeTicket.resolvedDate ?? "Today"}) by {assignedStaff}
                      </span>

                      <button
                        type="button"
                        onClick={handleReopenTicket}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-white px-3.5 text-xs font-semibold text-[#475569] transition hover:bg-[#f8fafc]"
                      >
                        <RotateCcw size={13} />
                        Reopen Ticket
                      </button>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="py-16 text-center text-sm text-[#94a3b8]">
                Select a ticket from the queue to review and resolve.
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}