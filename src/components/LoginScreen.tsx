import { type FormEvent, useState } from "react";
import type { Role, UserSession } from "../types/unihelp";

const asset = (name: string) => `/assets/${name}`;

const features = [
  {
    icon: "3a1ad.svg",
    title: "AI-Powered Chat Assistance",
    description: "Instant answers to common portal and academic questions, 24/7.",
  },
  {
    icon: "9183f.svg",
    title: "Automated Ticket Tracking",
    description: "Submit support requests and track status updates in real time.",
  },
  {
    icon: "c9e67.svg",
    title: "Secure Single Sign-On (SSO)",
    description: "One secure login for students, faculty, and staff.",
  },
];

interface LoginScreenProps {
  onLoginSuccess: (session: UserSession) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [role, setRole] = useState<Role>("student");
  const [idNumber, setIdNumber] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState("");

 function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (role === "staff") {
      const staffId = idNumber.trim() || "ICT-2024-001";
      onLoginSuccess({
        idNumber: staffId,
        name: "M. Santos",
        initials: "MS",
        email: "m.santos@unc.edu.ph",
        role: "staff",
      });
      return;
    }

    const cleanId = idNumber.trim() || "2026-01892";
    onLoginSuccess({
      idNumber: cleanId,
      name: "Juan Dela Cruz",
      initials: "JD",
      email: "juan.delacruz@unc.edu.ph",
      role: "student",
    });
  }

  function handleGSuiteLogin() {
    if (role === "staff") {
      onLoginSuccess({
        idNumber: "ICT-2024-001",
        name: "M. Santos",
        initials: "MS",
        email: "m.santos@unc.edu.ph",
        role: "staff",
      });
      return;
    }

    onLoginSuccess({
      idNumber: "2026-01892",
      name: "Juan Dela Cruz",
      initials: "JD",
      email: "juan.delacruz@unc.edu.ph",
      role: "student",
    });
  }

  return (
    <main className="min-h-dvh bg-[#f8fafc] text-[#0f172a] lg:grid lg:grid-cols-[minmax(0,775.5px)_minmax(520px,1fr)]">
      <section className="flex min-h-dvh flex-col justify-between border-[#e2e8f0] bg-white px-6 py-8 lg:border-r lg:px-[52px] lg:py-[56px]">
        <div>
          <header className="flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#fecaca] bg-[#fef2f2]">
              <img
                src={asset("3ccf0.png")}
                alt="University of Nueva Caceres seal"
                className="size-12 object-cover"
              />
            </div>
            <div>
              <p className="font-semi text-sm leading-[19.25px] tracking-[-0.14px]">
                University of Nueva Caceres
              </p>
              <p className="font-semi text-[11px] leading-[16.5px] tracking-[0.88px] text-[#94a3b8]">
                ICT DEPARTMENT
              </p>
            </div>
          </header>

          <div className="pt-10">
            <h1 className="font-bold-face text-[32px] leading-[38.4px] tracking-[-0.8px]">
              Welcome to UniHelp AI
            </h1>
            <p className="font-regular max-w-[380px] pt-3.5 text-base leading-[27.2px] text-[#64748b]">
              Your 24/7 hub for academic, administrative, and technical support. Get fast answers or
              easily submit requests via ticket.
            </p>
          </div>

          <div className="mt-8 border-t border-[#f1f5f9] pt-6">
            <div className="flex max-w-[670.5px] flex-col gap-3">
              {features.map((feature) => (
                <article
                  key={feature.title}
                  className="flex gap-4 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4"
                >
                  <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#fecaca] bg-[#fef2f2]">
                    <img src={asset(feature.icon)} alt="" />
                  </div>
                  <div>
                    <h2 className="font-semi text-[13px] leading-[18.2px]">{feature.title}</h2>
                    <p className="font-regular pt-0.5 text-xs leading-[19.2px] text-[#64748b]">
                      {feature.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <footer className="font-regular mt-12 flex justify-between border-t border-[#f1f5f9] pt-5 text-xs leading-[18px] text-[#94a3b8]">
          <span>Powered by UNC ICT Department</span>
          <span>© 2026</span>
        </footer>
      </section>

      <section className="flex min-h-dvh items-center justify-center px-5 py-10 lg:px-8">
        <div className="w-full max-w-[440px]">
          <div className="rounded-2xl border border-[#e2e8f0] bg-white px-6 pb-8 pt-9 shadow-[0_1px_1px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.06)] sm:px-9">
            <h2 className="font-bold-face text-[22px] leading-[33px] tracking-[-0.44px]">
              Sign In to Your Account
            </h2>
            <p className="font-regular pt-1.5 text-[13px] leading-[19.5px] text-[#64748b]">
              Select your role to access personalized support
            </p>

            <div
              className="mt-6 flex rounded-xl border border-[#e2e8f0] bg-[#f1f5f9] p-1"
              role="tablist"
              aria-label="Role selection"
            >
              <button
                type="button"
                role="tab"
                aria-selected={role === "student"}
                onClick={() => {
                  setRole("student");
                  setMessage("");
                }}
                className={`font-bold-face min-w-0 flex-1 cursor-pointer rounded-lg border border-transparent px-3 py-2 text-sm leading-5 transition ${
                  role === "student"
                    ? "bg-[#8b0000] text-white shadow-[0_1px_2px_rgba(139,0,0,0.25)]"
                    : "font-medium-face text-[#64748b]"
                }`}
              >
                Student / Faculty
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={role === "staff"}
                onClick={() => {
                  setRole("staff");
                  setMessage("");
                }}
                className={`font-medium-face min-w-0 flex-1 cursor-pointer rounded-lg border border-transparent px-3 py-2 text-sm leading-5 transition ${
                  role === "staff"
                    ? "font-bold-face bg-[#8b0000] text-white shadow-[0_1px_2px_rgba(139,0,0,0.25)]"
                    : "text-[#64748b]"
                }`}
              >
                ICT Staff / Admin
              </button>
            </div>

            <form className="mt-6 flex flex-col gap-[18px]" onSubmit={handleSubmit}>
              <label className="block">
                <span className="font-semi block text-xs leading-[18px] tracking-[0.12px] text-[#374151]">
                  {role === "student" ? "UNC Student / Staff ID Number" : "ICT Staff / Admin ID"}{" "}
                  <span className="text-[#8b0000]">*</span>
                </span>
                <span className="relative mt-1.5 block">
                  <img
                    src={asset("3d6d6.svg")}
                    alt=""
                    className="pointer-events-none absolute left-[13px] top-1/2 z-10 -translate-y-1/2"
                  />
                  <input
                    required
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value)}
                    placeholder={role === "student" ? "e.g., 2026-00123" : "e.g., ICT-2024-001"}
                    className="font-regular h-[41.5px] w-full rounded-[10px] border border-[#cbd5e1] bg-white py-2.5 pl-[38px] pr-3.5 text-[13px] outline-none transition placeholder:text-[rgba(15,23,42,0.5)] focus:border-[#8b0000] focus:ring-2 focus:ring-[#8b0000]/10"
                  />
                </span>
              </label>

              <label className="block">
                <span className="font-semi block text-xs leading-[18px] tracking-[0.12px] text-[#374151]">
                  Password <span className="text-[#8b0000]">*</span>
                </span>
                <span className="relative mt-1.5 block">
                  <img
                    src={asset("f9758.svg")}
                    alt=""
                    className="pointer-events-none absolute left-[13px] top-1/2 z-10 -translate-y-1/2"
                  />
                  <input
                    required
                    type={showPassword ? "text" : "password"}
                    defaultValue="password"
                    className="font-regular h-[41.5px] w-full rounded-[10px] border border-[#cbd5e1] bg-white py-2.5 pl-[38px] pr-[42px] text-[13px] outline-none transition focus:border-[#8b0000] focus:ring-2 focus:ring-[#8b0000]/10"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-2.5 top-1/2 flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded hover:bg-[#f1f5f9]"
                  >
                    <img
                      src={asset("6ce8c.svg")}
                      alt=""
                      className={showPassword ? "opacity-100" : "opacity-70"}
                    />
                  </button>
                </span>
              </label>

              <div className="flex items-center justify-between gap-4">
                <label className="font-regular flex cursor-pointer items-center gap-2 text-xs leading-[18px] text-[#475569]">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    className="size-4 accent-[#8b0000]"
                  />
                  Remember this device
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setMessage("Password recovery instructions would be sent to your @unc.edu.ph email.")
                  }
                  className="font-medium-face cursor-pointer text-xs leading-[18px] text-[#8b0000] hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="font-bold-face cursor-pointer rounded-[10px] bg-[#8b0000] py-[11px] text-sm leading-[21px] tracking-[0.14px] text-white transition-colors duration-300 ease-out hover:bg-[#550202] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b0000]"
              >
                Sign In to UniHelp AI
              </button>

              <div className="flex items-center gap-2.5">
                <span className="h-px flex-1 bg-[#e2e8f0]" />
                <span className="font-semi text-[11px] leading-[16.5px] tracking-[0.88px] text-[#94a3b8]">
                  OR
                </span>
                <span className="h-px flex-1 bg-[#e2e8f0]" />
              </div>

              <button
                type="button"
                onClick={handleGSuiteLogin}
                className="font-medium-face flex cursor-pointer items-center justify-center gap-2.5 rounded-[10px] border border-[#e2e8f0] bg-white px-4 py-2.5 text-[13px] leading-[19.5px] transition hover:bg-[#f8fafc]"
              >
                <img src={asset("db3ee.svg")} alt="" />
                Sign in with UNC G-Suite (@unc.edu.ph)
              </button>

              {message && (
                <p
                  role="status"
                  className="font-regular -my-1 rounded-lg bg-[#fef2f2] px-3 py-2 text-xs leading-[18px] text-[#8b0000]"
                >
                  {message}
                </p>
              )}
            </form>

            <div className="mt-6 flex gap-[7px] border-t border-[#f1f5f9] pt-[18px]">
              <img src={asset("ee8bb.svg")} alt="" className="mt-0.5 size-4 shrink-0" />
              <p className="font-regular text-[11.5px] leading-[18.975px] text-[#94a3b8]">
                Need help logging in?{" "}
                <span className="font-semi text-[#475569]">
                  Visit the ICT Helpdesk on the 2nd Floor, JH Building.
                </span>
              </p>
            </div>
          </div>

          <p className="font-regular pt-[18px] text-center text-[11px] leading-[17.6px] text-[#94a3b8]">
            By signing in, you agree to the{" "}
            <button
              type="button"
              onClick={() => setMessage("UNC ICT Services Terms of Use.")}
              className="cursor-pointer text-[#8b0000] hover:underline"
            >
              Terms of Use
            </button>{" "}
            and{" "}
            <button
              type="button"
              onClick={() => setMessage("UNC ICT Services Privacy Policy.")}
              className="cursor-pointer text-[#8b0000] hover:underline"
            >
              Privacy Policy
            </button>{" "}
            of UNC ICT Services.
          </p>
        </div>
      </section>
    </main>
  );
}