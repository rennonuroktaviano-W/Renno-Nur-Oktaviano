import type { Experience } from "@/types/experience";

/** Faktanya harus sama dengan CV di `docs/cv/cv.html`. */
export const experience: Experience = {
  company: "PT. Deswa Invisco Multitama",
  internship: {
    title: "Software Developer Intern",
    period: "June to November 2026",
    summary: "Contributed to three internal systems in six months.",
    work: [
      {
        name: "SILKA Finance",
        text: "A finance system that keeps account balances accurate, even when several people work at once.",
        href: "#silka",
      },
      {
        name: "Deswa CoreSystem",
        text: "A single entry point for internal services, with a clear approval process from draft to delivery.",
      },
      {
        name: "Reinsurance Report",
        text: "Premium and claim records, turned into a complete and consistent Excel report.",
      },
    ],
  },
  contract: {
    title: "Freelance Full-Stack Developer",
    period: "December 2026 to present",
    product: "HRIS Dignity",
    summary:
      "A complete HR platform for multiple companies. HR teams work from a web portal, while employees manage their own needs from a mobile app.",
    modules: [
      { name: "Attendance", art: "attendance", text: "Employees check in with a verified location and photo." },
      { name: "Payroll", art: "payroll", text: "HR prepares salaries, and employees receive a PDF payslip." },
      { name: "Leave", art: "leave", text: "Requests, approvals, and balances are managed in one place." },
      { name: "HR tickets", art: "tickets", text: "Employees raise a request and are notified when HR responds." },
    ],
  },
};
