import type { Ticket } from "../types/unihelp";

interface TicketTrackerProps {
  tickets: Ticket[];
  onSelectTicket: (ticket: Ticket) => void;
}

export default function TicketTracker({ tickets, onSelectTicket }: TicketTrackerProps) {
  const openTickets = tickets.filter((t) => t.status === "In Progress");
  const resolvedTickets = tickets.filter((t) => t.status === "Resolved");
  const featuredTicket = openTickets[0];

  return (
    <aside className="sidebar">
      <div className="sidebar-heading">
        <div>
          <span className="ticket-icon">
            <img src="/assets/413b7.svg" alt="" />
          </span>
          <b>Active Ticket Tracker</b>
        </div>
        {featuredTicket && (
          <button type="button" onClick={() => onSelectTicket(featuredTicket)}>
            View All <img src="/assets/b9eaa.svg" alt="" />
          </button>
        )}
      </div>

      {featuredTicket && (
        <section className="active-ticket">
          <div className="ticket-summary">
            <div className="ticket-meta">
              <code>{featuredTicket.id}</code>
              <span className="progress-badge">
                <i /> {featuredTicket.status}
              </span>
            </div>
            <strong>{featuredTicket.title}</strong>
            <span className="department">🏢 {featuredTicket.department.toUpperCase()}</span>
          </div>
          <div className="timeline-wrap">
            <h2>PROGRESS TIMELINE</h2>
            <ol className="timeline">
              <li className="done">
                <span>
                  <img src="/assets/ce4ae.svg" alt="" />
                </span>
                <div>
                  <b>Ticket Submitted</b>
                  <small>{featuredTicket.submittedAt}</small>
                </div>
              </li>
              <li className="done">
                <span>
                  <img src="/assets/ce4ae.svg" alt="" />
                </span>
                <div>
                  <b>AI Auto-Categorized as Technical</b>
                  <small>Category: {featuredTicket.category}</small>
                </div>
              </li>
              <li className="current">
                <span />
                <div>
                  <b>Assigned to ICT Specialist</b>
                  <small>Staff: {featuredTicket.assignedStaff ?? "M. Santos"}</small>
                </div>
              </li>
              <li>
                <span />
                <div>
                  <b>Resolution &amp; Feedback</b>
                  <small>Pending response</small>
                </div>
              </li>
            </ol>
            <button
              type="button"
              className="details-button"
              onClick={() => onSelectTicket(featuredTicket)}
            >
              <img src="/assets/31368.svg" alt="" />
              Add Update / View Details
            </button>
          </div>
        </section>
      )}

      <h2 className="history-title">RECENT TICKET HISTORY</h2>
      {resolvedTickets.map((ticket) => (
        <button
          key={ticket.id}
          type="button"
          className="history-card"
          onClick={() => onSelectTicket(ticket)}
        >
          <span>
            <code>{ticket.id}</code>
            <b>{ticket.title}</b>
            <small>
              {ticket.department} · {ticket.resolvedDate}
            </small>
          </span>
          <span className="status-badge">
            <i />
            Resolved
          </span>
        </button>
      ))}

      <div className="ticket-stats">
        <div>
          <b>{openTickets.length}</b>
          <span>Open Tickets</span>
        </div>
        <div>
          <b>{resolvedTickets.length}</b>
          <span>Resolved Total</span>
        </div>
      </div>
    </aside>
  );
}