import { type ChangeEvent, type DragEvent, type FormEvent, useRef, useState } from "react";
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  CloudUpload,
  FileText,
  OctagonAlert,
  Rocket,
  X,
  Zap,
} from "lucide-react";
import type { Ticket, TicketDraft, TicketUrgency } from "../types/unihelp";

const DEPARTMENTS = [
  "ICT Department (Technical & Portal)",
  "Registrar's Office",
  "Student Accounting Office",
  "Office of Student Affairs (OSA)",
  "University Library",
];

const CATEGORIES = [
  "Google Classroom & G-Suite Access",
  "Campus Network & WiFi",
  "Clearance & Enrollment",
  "Academic Records & TOR",
  "Billing & Assessment",
  "Portal Account & Password",
];

const URGENCY_OPTIONS: TicketUrgency[] = [
  "Low",
  "Standard (24–48h SLA)",
  "Critical / Exam Block",
];

interface CreateTicketModalProps {
  draft: TicketDraft;
  nextTicketNumber: number;
  onClose: () => void;
  onSubmitTicket: (ticket: Ticket) => void;
}

export default function CreateTicketModal({
  draft,
  nextTicketNumber,
  onClose,
  onSubmitTicket,
}: CreateTicketModalProps) {
  const [title, setTitle] = useState(draft.title);
  const [department, setDepartment] = useState(
    DEPARTMENTS.includes(draft.department) ? draft.department : DEPARTMENTS[0]
  );
  const [category, setCategory] = useState(
    CATEGORIES.includes(draft.category) ? draft.category : CATEGORIES[0]
  );
  const [urgency, setUrgency] = useState<TicketUrgency>("Standard (24–48h SLA)");
  const [description, setDescription] = useState(draft.description);
  const [attachmentName, setAttachmentName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      setAttachmentName(file.name);
    }
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      setAttachmentName(file.name);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const formattedId = `#UNC-2026-${String(nextTicketNumber).padStart(3, "0")}`;
    const cleanDept = department.replace(" (Technical & Portal)", "");

    const newTicket: Ticket = {
      id: formattedId,
      title: title.trim(),
      department: cleanDept,
      category,
      urgency,
      description: description.trim(),
      status: "In Progress",
      submittedAt: "Just now",
      assignedStaff: cleanDept.includes("ICT") ? "M. Santos" : "R. Mendoza",
    };

    onSubmitTicket(newTicket);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/50 p-4 backdrop-blur-[3px]"
      role="presentation"
      onMouseDown={onClose}
    >
      <section
        className="max-h-[92dvh] w-full max-w-[580px] overflow-y-auto rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.25)] sm:p-7"
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-ticket-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="create-ticket-title"
              className="flex items-center gap-2 text-[18px] font-bold leading-6 tracking-[-0.3px] text-[#0f172a]"
            >
              <Zap size={18} className="fill-[#f59e0b] text-[#f59e0b]" />
              Create Support Ticket
            </h2>
            <p className="mt-1 text-xs text-[#64748b]">
              UniHelp AI has automatically pre-filled this form based on your conversation history.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#e2e8f0] text-[#64748b] transition hover:bg-[#f8fafc] hover:text-[#0f172a]"
          >
            <X size={16} />
          </button>
        </div>

        {/* AI Context Summary Banner */}
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3.5">
          <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-[#bae6fd] bg-[#e0f2fe] text-[#0284c7]">
            <Bot size={16} />
          </div>
          <p className="text-xs leading-[18.5px] text-[#475569]">
            <strong className="font-semibold text-[#0f172a]">AI Context Summary: </strong>
            {draft.summary}
          </p>
        </div>

        {/* Ticket Form */}
        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
          {/* Issue Title */}
          <label className="block">
            <span className="block text-xs font-semibold text-[#334155]">
              Issue Title <span className="text-[#8b0000]">*</span>
            </span>
            <input
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Brief summary of your concern"
              className="mt-1.5 h-10 w-full rounded-lg border border-[#cbd5e1] bg-white px-3.5 text-[13px] text-[#0f172a] outline-none transition focus:border-[#8b0000] focus:ring-2 focus:ring-[#8b0000]/10"
            />
          </label>

          {/* Target Department & Category */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <label className="block">
              <span className="block text-xs font-semibold text-[#334155]">
                Target Department <span className="text-[#8b0000]">*</span>
              </span>
              <select
                value={department}
                onChange={(event) => setDepartment(event.target.value)}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#cbd5e1] bg-white px-3 text-[13px] text-[#0f172a] outline-none transition focus:border-[#8b0000] focus:ring-2 focus:ring-[#8b0000]/10"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-[#334155]">
                Category <span className="text-[#8b0000]">*</span>
              </span>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#cbd5e1] bg-white px-3 text-[13px] text-[#0f172a] outline-none transition focus:border-[#8b0000] focus:ring-2 focus:ring-[#8b0000]/10"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Urgency Level */}
          <div>
            <span className="block text-xs font-semibold text-[#334155]">
              Urgency Level <span className="text-[#8b0000]">*</span>
            </span>
            <div className="mt-1.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {URGENCY_OPTIONS.map((option) => {
                const isSelected = urgency === option;
                const isCritical = option.startsWith("Critical");

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setUrgency(option)}
                    className={`flex h-9 items-center justify-center gap-1.5 rounded-lg border px-2.5 text-xs transition ${
                      isSelected
                        ? "border-[#8b0000] bg-[#fef2f2]/60 font-semibold text-[#8b0000]"
                        : "border-[#e2e8f0] bg-[#f8fafc] font-medium text-[#475569] hover:bg-[#f1f5f9]"
                    }`}
                  >
                    {isCritical && (
                      <OctagonAlert
                        size={13}
                        className={isSelected ? "text-[#8b0000]" : "text-[#dc2626]"}
                      />
                    )}
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detailed Description */}
          <label className="block">
            <span className="block text-xs font-semibold text-[#334155]">
              Detailed Description (Extracted from Chat) <span className="text-[#8b0000]">*</span>
            </span>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className="mt-1.5 w-full resize-y rounded-lg border border-[#cbd5e1] bg-white p-3 text-[13px] leading-[19.5px] text-[#0f172a] outline-none transition focus:border-[#8b0000] focus:ring-2 focus:ring-[#8b0000]/10"
            />
          </label>

          {/* Attachments Dropzone */}
          <div>
            <span className="block text-xs font-semibold text-[#334155]">Attachments</span>
            <div
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`mt-1.5 flex flex-col items-center justify-center rounded-xl border border-dashed px-4 py-4 text-center transition ${
                isDragging
                  ? "border-[#8b0000] bg-[#fef2f2]/40"
                  : "border-[#cbd5e1] bg-[#f8fafc]/60 hover:border-[#8b0000]/50 hover:bg-[#f8fafc]"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".png,.jpg,.jpeg,.pdf"
                onChange={handleFileChange}
                className="hidden"
              />
              {attachmentName ? (
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0f172a]">
                  <FileText size={16} className="text-[#8b0000]" />
                  <span>{attachmentName}</span>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setAttachmentName(null);
                    }}
                    className="ml-1 text-[11px] font-medium text-[#64748b] underline hover:text-[#8b0000]"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <>
                  <CloudUpload size={20} className="text-[#94a3b8]" />
                  <p className="mt-1.5 text-xs text-[#64748b]">
                    Drag and drop screenshots or error logs, or{" "}
                    <span className="font-semibold text-[#8b0000]">click to browse</span>
                  </p>
                  <small className="mt-0.5 text-[10.5px] text-[#94a3b8]">
                    PNG, JPG, PDF — max 10MB
                  </small>
                </>
              )}
            </div>
          </div>

          {/* SLA Routing Strip */}
          <div className="flex items-center gap-2 rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] px-3 py-2 text-[11px] font-medium text-[#166534]">
            <CheckCircle2 size={14} className="shrink-0 text-[#16a34a]" />
            <span>
              Auto-routed to <strong>{department.replace(" (Technical & Portal)", "")}</strong> ·{" "}
              {urgency}
            </span>
          </div>

          {/* Modal Footer Actions */}
          <div className="mt-1 flex flex-col-reverse items-center justify-between gap-3 border-t border-[#f1f5f9] pt-4 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#64748b] transition hover:bg-[#f8fafc] hover:text-[#0f172a] sm:w-auto"
            >
              <ArrowLeft size={14} />
              Cancel &amp; Return to Chat
            </button>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#8b0000] px-5 py-2.5 text-xs font-bold text-white shadow-[0_1px_2px_rgba(139,0,0,0.25)] transition hover:bg-[#580000] sm:w-auto"
            >
              <Rocket size={14} />
              Submit Support Ticket
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}