## How to Use & Test the Prototype (Evaluator Walkthrough)

> **Note:** This HCI prototype uses browser `localStorage` to simulate a live backend—no database setup or real university credentials are required. Any sample ID and password will authenticate.

### 1. Sign In to the Student Portal
1. Open the live deployed link and ensure the role toggle is set to **Student / Faculty**.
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