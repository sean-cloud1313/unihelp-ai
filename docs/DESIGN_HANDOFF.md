# UniHelp AI — Design Handoff Document

## Project & Team Information
* **Project Title:** UniHelp AI: An Intelligent Conversational and Automated Support Ticketing System for the University of Nueva Caceres
* **Institution:** University of Nueva Caceres (UNC) — School of Computer and Information Sciences / ICT Department
* **Course / Requirement:** Human-Computer Interaction (HCI) — Semi-Final Project Deliverable
* **Group Number:** Group 16
* **Group Members:**
  * **Member 1 (UI/UX Design & Frontend Development):** Sean Paul Luzana
  * **Member 2 (User Flow & Content):** Kimberly Mae Roxas
  * **Member 3 (Testing & Documentation):** John Christian Rivero
* **Tech Stack:** React 19, TypeScript (`.tsx`), Vite, Tailwind CSS v4, Lucide Icons, Browser `localStorage` State Sync

---

## 1. System Overview & User Journeys

**UniHelp AI** is a 24/7 academic, administrative, and technical support platform designed for the **University of Nueva Caceres**. Because the grading evaluation relies strictly on submitted repository artifacts and the deployed web application without a live presentation, the prototype implements a complete, closed-loop two-role workflow backed by persistent browser state (`localStorage`).

### Journey A: Student Self-Service & AI Ticket Escalation
1. **Role-Based Authentication (`LoginScreen.tsx`):**
   * User selects **Student / Faculty** on the segmented role toggle and signs in via UNC ID Number (e.g., `2026-01892`) or one-click **UNC G-Suite SSO (`@unc.edu.ph`)**.
2. **Conversational AI Triage (`ChatWorkspace.tsx`):**
   * Student selects one of five UNC quick-prompt chips (*Google Classroom Access Issue*, *Subject Clearance Process*, *Campus WiFi Connection*, *Transcript of Records Request*, *Tuition Fee Balance Check*) or enters a custom concern.
   * UniHelp AI provides immediate self-service troubleshooting steps alongside two contextual actions: **Try Self-Reset Steps** and **Create Support Ticket**.
3. **AI-Prefilled Escalation Modal (`CreateTicketModal.tsx`):**
   * Clicking **Create Support Ticket** launches a modal automatically populated with an **AI Context Summary**, **Issue Title**, **Target Department**, **Category**, and **Detailed Description** extracted from the chat session.
   * Student selects a 3-tier SLA urgency (*Low*, *Standard 24–48h SLA*, or *Critical / Exam Block*), optionally attaches supporting files (`PNG`, `JPG`, `PDF`), and submits.
4. **Real-Time Progress Tracking (`TicketTracker.tsx`):**
   * Newly created tickets (e.g., `#UNC-2026-090`) immediately appear at the top of the right-hand **Active Ticket Tracker** with a 4-stage vertical progress stepper (*Ticket Submitted → AI Auto-Categorized → Assigned to Specialist → Resolution & Feedback*).

### Journey B: ICT Staff / Admin Triage & Resolution Sync
1. **Staff Authentication (`LoginScreen.tsx`):**
   * Switching the login role toggle to **ICT Staff / Admin** authenticates staff personnel (e.g., `M. Santos`, `ICT-2024-001`) into the **Admin Portal**.
2. **Queue Filtering & KPI Monitoring (`AdminPortal.tsx`):**
   * Top KPI cards summarize **Open Queue**, **Critical / Exam Block**, **Assigned to Me**, and **Resolved Total** counts in real time.
   * Staff can filter tickets by status (*All*, *In Progress*, *Critical*, *Resolved*) or search by ticket ID, student name, or department.
3. **AI-Assisted Resolution & Cross-Role Sync (`AdminPortal.tsx`):**
   * Selecting a ticket opens its **UniHelp AI Triage Summary**, student inquiry details, and specialist reassignment dropdown.
   * Staff can click **Generate AI Suggested Reply** to draft a tailored UNC response and click **Resolve Ticket & Notify Student**, which immediately updates the student's **Active Ticket Tracker** and displays the official staff response inside the student's ticket details modal.

---

## 2. Design System & Tokens

### Color Palette
| Token Name | Hex Code | CSS / Tailwind Usage | UI Application |
| :--- | :--- | :--- | :--- |
| **UNC Primary Maroon** | `#8B0000` | `bg-[#8b0000]`, `text-[#8b0000]` | Primary CTA buttons, active role tabs, active ticket border, open ticket counters |
| **UNC Maroon Hover** | `#580000` / `#550202` | `hover:bg-[#580000]` | Primary button hover transitions (`300ms ease-out`) |
| **Soft Maroon Tint** | `#FEF2F2` | `bg-[#fef2f2]` | Icon badges, AI avatar background, active queue card highlight |
| **Maroon Border Tint** | `#FECACA` | `border-[#fecaca]` | Seal frame, feature icon borders, student portal pill border |
| **Canvas Background** | `#F8FAFC` | `bg-[#f8fafc]` | Main application shell, input backgrounds, secondary surfaces |
| **Card Surface** | `#FFFFFF` | `bg-white` | Topbar, chat container, tracker cards, modals, admin workspace |
| **Border Neutral** | `#E2E8F0` / `#CBD5E1` | `border-[#e2e8f0]` | Card outlines, dividers, form field borders |
| **Primary Ink** | `#0F172A` | `text-[#0f172a]` | Headings, ticket titles, primary body text |
| **Secondary Ink** | `#475569` / `#64748B` | `text-[#64748b]` | Subtitles, descriptions, metadata labels |
| **Muted Ink** | `#94A3B8` | `text-[#94a3b8]` | Timestamps, uppercase section kickers, helper text |
| **Status: In Progress** | `#FFFBEB` / `#92400E` | `.progress-badge` | Active ticket pill with `#F59E0B` amber indicator dot |
| **Status: Resolved** | `#F0FDF4` / `#166534` | `.status-badge` | Resolved ticket pill with `#22C55E` green indicator dot |
| **AI Summary Accent** | `#E0F2FE` / `#0284C7` | `bg-[#e0f2fe] text-[#0284c7]` | AI Context Summary bot badge in modal and admin triage panel |

### Typography Scale
* **Primary UI Font:** `Inter` (`400` Regular, `500` Medium, `600` SemiBold, `700` Bold, `800` ExtraBold)
* **Monospace Identifier Font:** `Cousine` (`700` Bold) — used strictly for ticket tracking codes (`#UNC-2026-089`)
* **Scale Hierarchy:**
  * **Login Hero Title:** `32px` / `38.4px` line-height, Bold (`-0.8px` tracking)
  * **Portal Hero Heading:** `22px` / `28.6px` line-height, Bold (`-0.44px` tracking)
  * **Modal / Section Title:** `18px–22px`, Bold (`-0.3px` to `-0.4px` tracking)
  * **Chat & Form Body:** `13px–14px`, Regular (`21.45px` line-height for readability)
  * **Badges, Timestamps & Kickers:** `10px–11px`, SemiBold/Bold (`0.5px–0.88px` uppercase letter-spacing)

---

## 3. Component Architecture & Screen Mapping

| Screen / Frame | Component File | Key Interactive States & HCI Affordances |
| :--- | :--- | :--- |
| **Login Screen (Student & Admin)** | `src/components/LoginScreen.tsx` | Segmented role switcher, dynamic ID placeholder, password show/hide toggle, remember device checkbox, inline feedback banner, G-Suite SSO shortcut |
| **Portal Navigation Bar** | `src/components/Navbar.tsx` | Sticky `64px` header, live search bar matching ticket IDs/titles, notification popover with unread dot, profile menu with sign-out |
| **AI Chat Workspace** | `src/components/ChatWorkspace.tsx` | Horizontal quick-prompt chips, `Enter`-to-send composer, live `aria-live` message thread, contextual AI escalation buttons |
| **Active Ticket Tracker** | `src/components/TicketTracker.tsx` | Featured active ticket card with 4-step vertical timeline, clickable resolved ticket history cards, live Open/Resolved counters |
| **Support Ticket Modal** | `src/components/CreateTicketModal.tsx` | AI Context Summary banner, pre-filled inputs, department & category selects, 3-tier SLA urgency buttons, drag-and-drop file upload, live SLA routing confirmation |
| **ICT Staff / Admin Portal** | `src/components/AdminPortal.tsx` | 4-card KPI strip, filterable ticket queue, specialist reassignment select, one-click AI suggested reply generator, resolve/reopen workflow synced with Student Portal |

---

## 4. Usability & Accessibility Compliance
* **Keyboard Navigation:** All interactive buttons, role tabs (`role="tab"`, `aria-selected`), modals (`role="dialog"`, `aria-modal="true"`), and chat inputs (`Enter` to send, `Shift + Enter` for newline) support full keyboard operation.
* **Visual Feedback & Error Prevention:** Non-blocking toast notifications confirm ticket creation, updates, and resolutions; disabled submit states prevent empty chat submissions; required fields are marked with `#8B0000` asterisks.
* **Responsive Layout:** Adapts cleanly across desktop (`>1180px` split grid), tablet (`900px–1180px` compact header & `360px` sidebar), and mobile (`<620px` stacked single-column layout).