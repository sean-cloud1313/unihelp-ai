import { useMemo, useState } from "react";
import type { Ticket, UserSession } from "../types/unihelp";

interface NavbarProps {
  session: UserSession;
  tickets: Ticket[];
  onLogout: () => void;
  onNotify: (message: string) => void;
}

export default function Navbar({ session, tickets, onLogout, onNotify }: NavbarProps) {
  const [panel, setPanel] = useState<"notifications" | "profile" | null>(null);
  const [search, setSearch] = useState("");

  const searchHint = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return "";
    const matched = tickets.find(
      (t) => t.id.toLowerCase().includes(query) || t.title.toLowerCase().includes(query)
    );
    return matched
      ? `Found ${matched.status.toLowerCase()} ticket ${matched.id} — ${matched.title}`
      : `Knowledge base results for “${search}”`;
  }, [search, tickets]);

  return (
    <header className="topbar">
      <div className="brand">
        <div className="seal">
          <img src="/assets/268b2.png" className="seal-pattern" alt="" />
          <img src="/assets/3ccf0.png" className="seal-logo" alt="UNC seal" />
        </div>
        <div className="brand-copy">
          <strong>UniHelp AI</strong>
          <span>UNC ICT DEPARTMENT</span>
        </div>
        <span className="portal-pill">STUDENT PORTAL</span>
      </div>

      <div className="search-wrap">
        <img src="/assets/82435.svg" alt="" />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search knowledge base or ticket ID..."
          aria-label="Search knowledge base or ticket ID"
        />
        {searchHint && <div className="search-result">{searchHint}</div>}
      </div>

      <div className="account-actions">
        <div className="popover-anchor">
          <button
            type="button"
            className="icon-button"
            aria-label="Notifications"
            onClick={() => setPanel(panel === "notifications" ? null : "notifications")}
          >
            <img src="/assets/21d2d.svg" alt="" />
            <span className="notification-dot" />
          </button>
          {panel === "notifications" && (
            <div className="popover notification-popover">
              <b>Notifications</b>
              <p>Your ICT ticket #UNC-2026-089 was assigned to M. Santos.</p>
              <small>2 minutes ago</small>
            </div>
          )}
        </div>

        <button
          type="button"
          className="icon-button"
          aria-label="Help center"
          onClick={() => onNotify("UNC Student Help Center ready. Ask UniHelp AI below.")}
        >
          <img src="/assets/fe892.svg" alt="" />
        </button>

        <span className="top-divider" />

        <div className="popover-anchor">
          <button
            type="button"
            className="profile-button"
            onClick={() => setPanel(panel === "profile" ? null : "profile")}
          >
            <span className="avatar small">{session.initials}</span>
            <span className="profile-copy">
              <b>{session.name}</b>
              <small>ID: {session.idNumber}</small>
            </span>
            <img src="/assets/0d9ca.svg" alt="" />
          </button>
          {panel === "profile" && (
            <div className="popover profile-popover">
              <button
                type="button"
                onClick={() => {
                  setPanel(null);
                  onNotify(`Signed in as ${session.name} (${session.email})`);
                }}
              >
                Student profile
              </button>
              <button
                type="button"
                onClick={() => {
                  setPanel(null);
                  onNotify("Portal notifications enabled.");
                }}
              >
                Portal settings
              </button>
              <button type="button" onClick={onLogout}>
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}