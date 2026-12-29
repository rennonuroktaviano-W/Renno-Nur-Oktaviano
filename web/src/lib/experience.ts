import type { Experience } from "@/types/experience";

/** Isi harus sama dengan CV di `docs/cv/cv.html`. */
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
        text: "One login dashboard, plus a workflow that takes each registration from draft to delivery.",
      },
      {
        name: "Reinsurance Report",
        text: "Premiums and claims go in. A finished three-sheet Excel workbook comes out.",
      },
    ],
  },
  contract: {
    title: "Freelance Full-Stack Developer",
    period: "December 2026 to now",
    product: "HRIS Dignity",
    summary:
      "An HR platform for several companies at once: a web portal for HR, a mobile app for employees, and the 44 API routes that connect them.",
    stack: ["Next.js", "TypeScript", "Flutter", "MariaDB"],
    modules: [
      { name: "Attendance", text: "Employees check in with their location and a photo." },
      { name: "Payroll", text: "HR enters the numbers, and the server creates each PDF payslip." },
      { name: "Leave", text: "Requests and balances live in one place." },
      { name: "HR tickets", text: "Employees ask, HR answers, and a notification follows." },
    ],
  },
};
