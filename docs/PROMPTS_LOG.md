# UniHelp AI — AI Development & Prompts Log

## Project & Team Information
* **Project:** UniHelp AI: An Intelligent Conversational and Automated Support Ticketing System for the University of Nueva Caceres
* **Course / Requirement:** Human-Computer Interaction (HCI) — Semi-Final Project
* **Group Number:** Group 16
* **Group Members:**
  * **Member 1:** Sean Paul Luzana
  * **Member 2:** Kimberly Mae Roxas
  * **Member 3:** John Christian Rivero
* **AI Tools Utilized:** Figma Make (UI Prototyping & Initial Code Export), Google Gemini (System Architecture, `.tsx` Component Refactoring, Interactive State Logic, Admin Portal Design & Documentation)

---

## Chronological Prompt & Engineering Log

### Phase 1: Initial UI Prototyping in Figma Make
* **Tool:** Figma Make
* **Prompt Objective:** Generated high-fidelity desktop UI frames for UniHelp AI tailored to the University of Nueva Caceres (UNC ICT Department), covering the split-screen Login Screen (Student/Faculty and ICT Staff/Admin toggles), Student Portal (AI chat workspace + Active Ticket Tracker sidebar), and AI-prefilled Support Ticket Modal.
* **Key Output:** Desktop Figma frames using UNC Maroon (`#8B0000`), Slate neutrals (`#F8FAFC`, `#E2E8F0`), `Inter` typography, and `Cousine` monospace ticket IDs, alongside initial `.tsx` and `.css` exports.
* **Manual Adjustments:** Refined spacing, badge contrast, and UNC-specific academic and technical categories (Google Classroom, Subject Clearance, Campus WiFi, TOR, Tuition Balance).

### Phase 2: Vite + React + TypeScript Project Scaffolding
* **Tool:** Google Gemini
* **Prompt Objective:** Specified the project setup requirements to convert the exported Figma designs into a modular TypeScript React (`.tsx`) web application aligned with the course rubric and deployment deliverables.
* **Key Output:** Scaffolded a Vite + React + TypeScript (`react-ts`) project with Oxlint, Tailwind CSS v4 (`@tailwindcss/vite`), and `lucide-react`, organized into modular directories (`src/types/`, `src/components/`, `docs/`).
* **Manual Adjustments:** Removed unused template `App.css`, configured `@tailwindcss/vite` in `vite.config.ts`, and loaded `Inter` and `Cousine` fonts via Google Fonts in `index.html`.

### Phase 3: Login Screen Refactoring & Asset Integration
* **Tool:** Google Gemini
* **Prompt Objective:** Directed the refactoring of the exported Figma login screen code into reusable TypeScript components and verified static SVG/PNG asset routing inside `public/assets/`.
* **Key Output:** Created `src/types/unihelp.ts` data interfaces and structured `src/components/LoginScreen.tsx` with strict TypeScript event typing (`type FormEvent`), interactive role toggle state, password visibility controls, and UNC seal/icon rendering.
* **Manual Adjustments:** Adjusted flex alignment on the footer helpdesk icon (`size-4 shrink-0`) to preserve a `1:1` aspect ratio across viewport sizes.

### Phase 4: Student Portal & AI Triage Workspace
* **Tool:** Google Gemini
* **Prompt Objective:** Instructed the decomposition of the Desktop Student Portal export into modular components with interactive frontend state and `localStorage` persistence in place of an external database.
* **Key Output:** Split the portal into `src/components/Navbar.tsx`, `src/components/ChatWorkspace.tsx`, and `src/components/TicketTracker.tsx`, implementing keyword-aware UNC AI responses for all five quick-prompt chips and persistent ticket tracking.
* **Manual Adjustments:** Replaced unbundled Figma SVG references across the portal with standardized `lucide-react` outline icons (`Search`, `Bell`, `Bot`, `Sparkles`, `Paperclip`, `Mic`, `Send`, `Ticket`, `Check`, `SquarePen`).

### Phase 5: AI-Prefilled Support Ticket Modal
* **Tool:** Google Gemini
* **Prompt Objective:** Requested an isolated modal component matching the Desktop Support Ticket Modal design while preserving the existing Student Portal layout and state.
* **Key Output:** Built `src/components/CreateTicketModal.tsx` featuring the AI Context Summary banner, pre-filled title/department/category/description inputs, 3-tier SLA urgency selector, drag-and-drop file upload zone, and live ticket creation into `TicketTracker`.
* **Manual Adjustments:** Linked modal submission to post an automated confirmation message in the active chat session and update the Open Tickets summary counter.

### Phase 6: ICT Staff / Admin Portal & Cross-Role State Sync
* **Tool:** Google Gemini
* **Prompt Objective:** Directed the design and implementation of an ICT Staff / Admin Portal consistent with the existing UNC design system and wired it into the Login Screen role switcher and root state.
* **Key Output:** Built `src/components/AdminPortal.tsx` with a 4-card KPI strip, filterable Support Ticket Queue, specialist assignment selector, AI-suggested reply generator, and one-click ticket resolution synced via `localStorage` to the Student Portal.
* **Manual Adjustments:** Verified the end-to-end closed-loop workflow: creating a ticket as a Student, switching to ICT Staff / Admin (`M. Santos`), resolving the ticket with an AI-assisted note, and confirming the updated **Resolved** status and staff reply in the Student Portal.

### Phase 7: Design Handoff & Figma Make Reverse-Prompting
* **Tool:** Google Gemini
* **Prompt Objective:** Generated structured technical handoff documentation, team attribution blocks, a formal prompt log, and a reverse-engineered Figma Make specification for the Admin Portal.
* **Key Output:** Completed `docs/DESIGN_HANDOFF.md`, `docs/PROMPTS_LOG.md`, and a detailed Figma Make prompt to keep Figma design frames synchronized with the implemented Admin Portal.