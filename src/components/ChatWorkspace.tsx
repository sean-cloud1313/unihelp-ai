import { type FormEvent, useState } from "react";
import type { ChatMessage, TicketDraft } from "../types/unihelp";

const suggestions = [
  ["🔑", "Google Classroom Access Issue"],
  ["📚", "Subject Clearance Process"],
  ["🌐", "Campus WiFi Connection"],
  ["📄", "Transcript of Records Request"],
  ["💳", "Tuition Fee Balance Check"],
] as const;

function buildAiResponse(prompt: string): { text: string; draft: TicketDraft } {
  const lower = prompt.toLowerCase();

  if (lower.includes("clearance")) {
    return {
      text: "To complete your Subject Clearance at UNC: 1. Check your Student Portal Clearance tab for any department holds (Library, Accounting, or College Dean). 2. Submit missing course requirements to your instructor. Need Registrar or Dean clearance verification?",
      draft: {
        summary: "Student is inquiring about subject clearance status and department holds.",
        title: "Subject Clearance Verification Inquiry",
        department: "Registrar's Office",
        category: "Clearance & Enrollment",
        description: prompt,
      },
    };
  }

  if (lower.includes("wifi") || lower.includes("network")) {
    return {
      text: "For UNC Campus WiFi (UNC-Student): 1. Forget the network and reconnect using your Student ID Number and portal password. 2. Set EAP method to PEAP and Phase 2 authentication to MSCHAPV2. Still unable to connect on campus?",
      draft: {
        summary: "Student cannot authenticate on UNC-Student campus WiFi network.",
        title: "Campus WiFi Authentication Issue",
        department: "ICT Department (Technical & Portal)",
        category: "Campus Network & WiFi",
        description: prompt,
      },
    };
  }

  if (lower.includes("transcript") || lower.includes("tor")) {
    return {
      text: "You can request a Transcript of Records (TOR) online via the UNC Registrar Request Portal or at Window 3, Administration Building. Processing takes 5–7 working days after clearance verification. Would you like to file a Registrar tracking ticket?",
      draft: {
        summary: "Student is requesting assistance or status update for Transcript of Records (TOR).",
        title: "Transcript of Records (TOR) Request Assistance",
        department: "Registrar's Office",
        category: "Academic Records & TOR",
        description: prompt,
      },
    };
  }

  if (lower.includes("tuition") || lower.includes("balance") || lower.includes("fee")) {
    return {
      text: "Your current assessment and remaining tuition balance are viewable under Accounting > Ledger in the UNC Student Portal. Payments made via partner banks reflect within 24–48 hours. Need an official ledger reconciliation ticket?",
      draft: {
        summary: "Student needs assistance verifying tuition fee balance or payment posting.",
        title: "Tuition Fee Balance & Payment Posting Check",
        department: "Student Accounting Office",
        category: "Billing & Assessment",
        description: prompt,
      },
    };
  }

  return {
    text: "I can help with that! Here are 2 ways to resolve Google Classroom issues: 1. Verify you are logged in using your official UNC G-Suite account (@unc.edu.ph). 2. Request a class code resend from your instructor. Would you like me to create an ICT support ticket for manual classroom enrollment assistance?",
    draft: {
      summary:
        "Student is unable to join Google Classroom for HCI subject due to an invalid class code error under their @unc.edu.ph account.",
      title: "Google Classroom Access Discrepancy – HCI Subject",
      department: "ICT Department (Technical & Portal)",
      category: "Google Classroom & G-Suite Access",
      description: prompt,
    },
  };
}

interface ChatWorkspaceProps {
  messages: ChatMessage[];
  userInitials: string;
  onSendMessage: (message: ChatMessage) => void;
  onOpenSelfReset: () => void;
  onOpenCreateTicket: (draft: TicketDraft) => void;
  onNotify: (text: string) => void;
}

export default function ChatWorkspace({
  messages,
  userInitials,
  onSendMessage,
  onOpenSelfReset,
  onOpenCreateTicket,
  onNotify,
}: ChatWorkspaceProps) {
  const [input, setInput] = useState("");

  function sendPrompt(rawText: string) {
    const text = rawText.trim();
    if (!text) return;

    const time = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date());

    onSendMessage({
      id: `user-${Date.now()}`,
      from: "user",
      text,
      time,
    });
    setInput("");

    const reply = buildAiResponse(text);
    window.setTimeout(() => {
      onSendMessage({
        id: `ai-${Date.now()}`,
        from: "ai",
        text: reply.text,
        time,
        actions: true,
        draft: reply.draft,
      });
    }, 450);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    sendPrompt(input);
  }

  return (
    <main className="main-column">
      <section className="welcome-card">
        <div>
          <h1>How can UniHelp AI assist your UNC journey today?</h1>
          <p>
            Ask any academic, administrative, or technical question. If AI cannot fully resolve your
            issue, it will automatically escalate your concern via ticket.
          </p>
        </div>
        <div className="bot-feature">
          <img src="/assets/d7355.svg" alt="" />
          <span>✨</span>
        </div>
        <div className="suggestion-strip">
          {suggestions.map(([emoji, label]) => (
            <button key={label} type="button" onClick={() => sendPrompt(label)}>
              <span>{emoji}</span>
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="chat-card">
        <div className="chat-heading">
          <span className="online-dot" />
          <b>UniHelp AI — Active Session</b>
          <span className="date-pill">Today, Sept 24 2026</span>
        </div>

        <div className="messages" aria-live="polite">
          {messages.map((message) => (
            <div className={`message-row ${message.from}`} key={message.id}>
              {message.from === "ai" && (
                <div className="bot-avatar">
                  <img src="/assets/d7355.svg" alt="" />
                </div>
              )}
              <div className="message-stack">
                <div className={`bubble ${message.actions ? "action-bubble" : ""}`}>
                  {message.text}
                  {message.actions && (
                    <div className="bubble-actions">
                      <button
                        type="button"
                        className="secondary-action"
                        onClick={onOpenSelfReset}
                      >
                        Try Self-Reset Steps
                      </button>
                      <button
                        type="button"
                        className="ticket-action"
                        onClick={() =>
                          onOpenCreateTicket(
                            message.draft ?? {
                              summary:
                                "Student is unable to join Google Classroom for HCI subject due to an invalid class code error under their @unc.edu.ph account.",
                              title: "Google Classroom Access Discrepancy – HCI Subject",
                              department: "ICT Department (Technical & Portal)",
                              category: "Google Classroom & G-Suite Access",
                              description:
                                "I cannot access my Google Classroom for HCI subject. It keeps showing 'Class Code Invalid' even though I am using my official UNC G-Suite account.",
                            }
                          )
                        }
                      >
                        <img src="/assets/208a4.svg" alt="" />
                        Create Support Ticket
                      </button>
                    </div>
                  )}
                </div>
                <small>
                  {message.from === "ai" ? "UniHelp AI" : "You"} · {message.time}
                </small>
              </div>
              {message.from === "user" && <span className="avatar">{userInitials}</span>}
            </div>
          ))}
        </div>

        <form className="composer-wrap" onSubmit={handleSubmit}>
          <div className="composer">
            <button
              type="button"
              aria-label="Attach file"
              onClick={() => onNotify("Screenshot attachment ready for ticket escalation.")}
            >
              <img src="/assets/bc2c5.svg" alt="" />
            </button>
            <button
              type="button"
              aria-label="Voice input"
              onClick={() => onNotify("Voice input is ready.")}
            >
              <img src="/assets/e9261.svg" alt="" />
            </button>
            <span className="composer-divider" />
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
              placeholder="Describe your inquiry or concern in detail..."
              rows={1}
            />
            <button className="send-button" type="submit" disabled={!input.trim()}>
              <img src="/assets/20b27.svg" alt="" />
              <span className="sr-only">Send message</span>
            </button>
          </div>
          <small>
            UniHelp AI may make mistakes. Always verify important academic deadlines with your
            registrar.
          </small>
        </form>
      </section>
    </main>
  );
}