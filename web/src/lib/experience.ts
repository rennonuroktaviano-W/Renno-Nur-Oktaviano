import type { Experience } from "@/types/experience";

/** Faktanya harus sama dengan CV di `docs/cv/cv.html`. */
export const experience: Experience = {
  company: "PT. Deswa Invisco Multitama",
  internship: {
    title: "Software Developer Intern",
    period: "June to November 2026",
    summary: "Six months, three internal systems.",
    work: [
      {
        name: "SILKA Finance",
        text: "A back office where account balances stay right, even when two people save at once.",
        href: "#silka",
      },
      {
        name: "Deswa CoreSystem",
        text: "One front door for internal services, and a clear path from first draft to delivery.",
      },
      {
        name: "Reinsurance Report",
        text: "Premiums and claims go in. A finished Excel report comes out.",
      },
    ],
  },
  contract: {
    title: "Freelance Full-Stack Developer",
    period: "December 2026 to now",
    product: "HRIS Dignity",
    summary:
      "One home for HR across several companies. The HR team works from a web portal, and employees carry the rest in their pocket.",
    modules: [
      { name: "Attendance", text: "Employees check in with their location and a photo." },
      { name: "Payroll", text: "HR enters the numbers, and each payslip is ready as a PDF." },
      { name: "Leave", text: "Requests and balances live in one place." },
      { name: "HR tickets", text: "Employees ask, HR answers, and a notification follows." },
    ],
  },
};
