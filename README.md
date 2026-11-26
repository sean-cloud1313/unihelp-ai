# UniHelp AI: An Intelligent Conversational and Automated Support Ticketing System for the University of Nueva Caceres

An interactive Human-Computer Interaction (HCI) web prototype designed for the **University of Nueva Caceres (UNC) ICT Department**. UniHelp AI provides students with 24/7 AI-assisted academic and technical triage, automated support ticket escalation, and a synced ICT Staff / Admin resolution portal.

## Team Information
* **Course / Requirement:** Human-Computer Interaction (HCI) — Semi-Final Project
* **Group Number:** `[Enter Group Number]`
* **Members:**
  * **Sean Paul N. Luzana** — UI/UX Design & Frontend Development
  * **Kimberly Mae Roxas** — User Flow & Content
  * **John Christian Rivero** — Testing & Documentation

## Submission Artifacts & Documentation
* **Live Deployed App:** [https://unihelp-ai.seanpaul-luzana.workers.dev](https://unihelp-ai.seanpaul-luzana.workers.dev)
* **Design Handoff Document:** [docs/DESIGN_HANDOFF.md](./docs/DESIGN_HANDOFF.md)
* **AI Development & Prompts Log:** [docs/PROMPTS_LOG.md](./docs/PROMPTS_LOG.md)

## Key Features
* **Role-Based Authentication:** Switch between **Student / Faculty** and **ICT Staff / Admin** views or sign in via UNC G-Suite (`@unc.edu.ph`).
* **AI Conversational Triage:** Instant self-service guidance for common UNC concerns (Google Classroom, Subject Clearance, Campus WiFi, Transcript of Records, Tuition Balance).
* **AI-Prefilled Support Ticket Modal:** Automatically extracts issue titles, target departments, categories, and chat summaries into a 3-tier SLA ticket form.
* **Real-Time Ticket Tracker & Admin Sync:** Tickets created in the Student Portal appear live in the ICT Admin Portal queue and sync back to the student's tracker once resolved.

## How to Use & Test the Prototype (Evaluator Walkthrough)

> **Note:** This HCI prototype uses browser `localStorage` to simulate a live backend—no database setup or real university credentials are required. Any sample ID and password will authenticate.

### 1. Sign In to the Student Portal
1. Open the live deployed link ([unihelp-ai.seanpaul-luzana.workers.dev](https://unihelp-ai.seanpaul-luzana.workers.dev)) and ensure the role toggle is set to **Student / Faculty**.
2. Enter any sample UNC Student ID (e.g., `2026-01892`) with the pre-filled password and click **Sign In to UniHelp AI**, or click **Sign in with UNC G-Suite (@unc.edu.ph)** for one-click access.

### 2. Test AI Conversational Triage
1. In the **UniHelp AI** workspace, click any quick-prompt chip (such as **Campus WiFi Connection** or **Subject Clearance Process**) or type a custom concern into the chat bar.
2. Review the AI's troubleshooting steps, then click **Try Self-Reset Steps** to view the self-service guide or **Create Support Ticket** to escalate the issue.

### 3. Escalate via the AI-Prefilled Ticket Modal
1. Inside the **Create Support Ticket** modal, review the auto-populated **AI Context Summary**, **Issue Title**, **Target Department**, and **Category**.
2. Select an **Urgency Level** (e.g., *Standard 24–48h SLA* or *Critical / Exam Block*), optionally attach a sample file, and click **Submit Support Ticket**.
3. Confirm that the new ticket (e.g., `#UNC-2026-090`) immediately appears at the top of the **Active Ticket Tracker** on the right.

### 4. Resolve the Ticket in the ICT Staff / Admin Portal (Live Sync)
1. Click your profile pill in the top-right corner and select **Sign out**.
2. On the Login Screen, switch the role toggle to **ICT Staff / Admin** and sign in (e.g., `ICT-2024-001` or via **Sign in with UNC G-Suite**).
3. Select the newly submitted ticket from the **Support Ticket Queue**, click **Generate AI Suggested Reply** to draft a staff response, and click **Resolve Ticket & Notify Student**.
4. Sign out and log back in as **Student / Faculty** to verify that the ticket has moved to **Recent Ticket History** as **Resolved** with the staff response attached.

## Running Locally
```bash
npm install
npm run dev