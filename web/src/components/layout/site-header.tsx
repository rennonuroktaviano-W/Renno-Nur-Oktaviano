"use client";

import { motion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/types/navigation";

const navItems: NavItem[] = [
  { label: "Profil", href: "/profil" },
  { label: "Proyek", href: "/proyek" },
  { label: "Kontak", href: "/kontak" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });

  return (
    <header className="sticky top-0 z-40 h-16 bg-ink">
      <div className="flex h-full items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-lg font-bold tracking-tight"
        >
          Renno<span className="hidden sm:inline">&nbsp;Nur Oktaviano</span>
        </Link>
        <nav aria-label="Navigasi utama" className="flex gap-1 sm:gap-3">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="nav-link"
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-aktif"
                    className="absolute inset-x-2.5 bottom-1 h-1 bg-signal"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-paper/30"
      />
      <motion.span
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-signal"
      />
    </header>
  );
}
