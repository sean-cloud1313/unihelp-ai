import { useEffect, useState } from "react";
import AdminPortal from "./components/AdminPortal";
import ChatWorkspace from "./components/ChatWorkspace";
import CreateTicketModal from "./components/CreateTicketModal";
import LoginScreen from "./components/LoginScreen";
import Navbar from "./components/Navbar";
import TicketTracker from "./components/TicketTracker";
import type { ChatMessage, Ticket, TicketDraft, UserSession } from "./types/unihelp";

const initialMessages: ChatMessage[] = [
  {
    id: "msg-1",
    from: "user",
    text: "I cannot access my Google Classroom for HCI subject. It says Class Code Invalid.",
    time: "10:01 AM",
  },
  {
    id: "msg-2",
    from: "ai",
    text: "I can help with that! Here are 2 ways to resolve Google Classroom issues: 1. Verify you are logged in using your official UNC G-Suite account (@unc.edu.ph). 2. Request a class code resend from your instructor. Would you like me to create an ICT support ticket for manual classroom enrollment assistance?",
    time: "10:01 AM",
    actions: true,
    draft: {
      summary:
        "Student is unable to join Google Classroom for HCI subject due to an invalid class code error under their @unc.edu.ph account.",
      title: "Google Classroom Access Discrepancy – HCI Subject",
      department: "ICT Department (Technical & Portal)",
      category: "Google Classroom & G-Suite Access",
      description:
        "I cannot access my Google Classroom for HCI subject. It keeps showing 'Class Code Invalid' even though I am using my official UNC G-Suite account.",
    },
  },
];

const initialTickets: Ticket[] = [
  {
    id: "#UNC-2026-089",
    title: "Google Classroom Access Discrepancy",
    department: "ICT Department",
    category: "Account Access",
    urgency: "Standard (24–48h SLA)",
    description:
      "I cannot access my Google Classroom for HCI subject. It says Class Code Invalid.",
    status: "In Progress",
    submittedAt: "10:02 AM",
    assignedStaff: "M. Santos",
    studentName: "Juan Dela Cruz",
    studentId: "2026-01892",
    aiSummary:
      "Student is unable to join Google Classroom for HCI subject due to an invalid class code error under their @unc.edu.ph account.",
  },
  {
    id: "#UNC-2026-012",
    title: "TOR Clearance Request",
    department: "Registrar",
    category: "Academic Records",
    urgency: "Standard (24–48h SLA)",
    description: "Requesting Transcript of Records clearance verification.",
    status: "Resolved",
    submittedAt: "Sept 18",
    resolvedDate: "Sept 18",
    assignedStaff: "R. Mendoza",
    studentName: "Juan Dela Cruz",
    studentId: "2026-01892",
    staffReply:
      "Your subject and department clearances have been verified. Your Transcript of Records is ready for release at Registrar Window 3.",
  },
  {
    id: "#UNC-2026-004",
    title: "Campus WiFi Access Issue",
    department: "ICT Department",
    category: "Campus Network",
    urgency: "Low",
    description: "Unable to authenticate on UNC-Student WiFi.",
    status: "Resolved",
    submittedAt: "Sept 10",
    resolvedDate: "Sept 10",
    assignedStaff: "M. Santos",
    studentName: "Juan Dela Cruz",
    studentId: "2026-01892",
    staffReply:
      "RADIUS WiFi credentials reset. Reconnected successfully via UNC-Student network.",
  },
];

export default function App() {
  const [session, setSession] = useState<UserSession | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [tickets, setTickets] = useState<Ticket[]>(() => {
    const saved = localStorage.getItem("unihelp_tickets");
    return saved ? (JSON.parse(saved) as Ticket[]) : initialTickets;
  });
  const [activeModal, setActiveModal] = useState<"reset" | "details" | "create" | null>(null);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [ticketDraft, setTicketDraft] = useState<TicketDraft | null>(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("unihelp_tickets", JSON.stringify(tickets));
  }, [tickets]);

  function notify(text: string) {
    setToast(text);
    window.setTimeout(() => setToast(""), 3200);
  }

  function handleTicketSubmitted(newTicket: Ticket) {
    const enrichedTicket: Ticket = {
      ...newTicket,
      studentName: session?.name ?? "Juan Dela Cruz",
      studentId: session?.idNumber ?? "2026-01892",
      aiSummary: ticketDraft?.summary,
    };

    setTickets((prev) => [enrichedTicket, ...prev]);
    setActiveModal(null);

    const time = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date());

    setMessages((prev) => [
      ...prev,
      {
        id: `ai-ticket-${Date.now()}`,
        from: "ai",
        text: `Support ticket ${enrichedTicket.id} (${enrichedTicket.title}) has been created and routed to ${enrichedTicket.department} under ${enrichedTicket.urgency}. You can monitor its real-time progress in the Active Ticket Tracker.`,
        time,
      },
    ]);

    notify(`Submitted ${enrichedTicket.id} to ${enrichedTicket.department}!`);
  }

  function handleUpdateTicket(updated: Ticket) {
    setTickets((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  }

  if (!session) {
    return <LoginScreen onLoginSuccess={setSession} />;
  }

  if (session.role === "staff") {
    return (
      <>
        <AdminPortal
          session={session}
          tickets={tickets}
          onUpdateTicket={handleUpdateTicket}
          onLogout={() => setSession(null)}
          onNotify={notify}
        />
        {toast && <div className="toast">{toast}</div>}
      </>
    );
  }

  return (
    <div className="app-shell">
      <Navbar
        session={session}
        tickets={tickets}
        onLogout={() => setSession(null)}
        onNotify={notify}
      />

      <div className="workspace">
        <ChatWorkspace
          messages={messages}
          userInitials={session.initials}
          onSendMessage={(msg) => setMessages((prev) => [...prev, msg])}
          onOpenSelfReset={() => setActiveModal("reset")}
          onOpenCreateTicket={(draft) => {
            setTicketDraft(draft);
            setActiveModal("create");
          }}
          onNotify={notify}
        />

        <TicketTracker
          tickets={tickets}
          onSelectTicket={(ticket) => {
            setSelectedTicket(ticket);
            setActiveModal("details");
          }}
        />
      </div>

      {activeModal === "reset" && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={() => setActiveModal(null)}
        >
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label="Self-reset steps"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setActiveModal(null)}
              aria-label="Close"
            >
              ×
            </button>
            <span className="modal-kicker">SELF-RESET GUIDE</span>
            <h2>Restore Google Classroom access</h2>
            <ol>
              <li>Sign out of any personal Google accounts.</li>
              <li>Sign in with your official @unc.edu.ph account.</li>
              <li>Open the class link again or ask your instructor for a fresh code.</li>
            </ol>
            <button type="button" className="modal-primary" onClick={() => setActiveModal(null)}>
              Got it
            </button>
          </section>
        </div>
      )}

      {activeModal === "details" && selectedTicket && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={() => setActiveModal(null)}
        >
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label="Ticket details"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setActiveModal(null)}
              aria-label="Close"
            >
              ×
            </button>
            <span className="modal-kicker">
              {selectedTicket.status === "In Progress" ? "ACTIVE SUPPORT TICKET" : "RESOLVED TICKET"}
            </span>
            <h2>{selectedTicket.title}</h2>
            <code>{selectedTicket.id}</code>
            <p>{selectedTicket.description}</p>

            {selectedTicket.staffReply && (
              <div className="mb-4 rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] p-3 text-xs leading-[18px] text-[#166534]">
                <strong>Staff Response ({selectedTicket.assignedStaff ?? "M. Santos"}): </strong>
                {selectedTicket.staffReply}
              </div>
            )}

            <label>
              Add a follow-up note
              <textarea placeholder="Share any new details..." rows={3} />
            </label>
            <button
              type="button"
              className="modal-primary"
              onClick={() => {
                setActiveModal(null);
                notify(`Update saved for ${selectedTicket.id}.`);
              }}
            >
              Save Update
            </button>
          </section>
        </div>
      )}

      {activeModal === "create" && ticketDraft && (
        <CreateTicketModal
          draft={ticketDraft}
          nextTicketNumber={87 + tickets.length}
          onClose={() => setActiveModal(null)}
          onSubmitTicket={handleTicketSubmitted}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}