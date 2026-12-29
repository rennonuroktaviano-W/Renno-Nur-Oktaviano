"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Intent } from "@/lib/contact";

type IntentState = { intent: Intent; setIntent: (intent: Intent) => void };

const IntentContext = createContext<IntentState>({
  intent: "project",
  setIntent: () => {},
});

export const useContactIntent = () => useContext(IntentContext);

export function ContactIntentProvider({ children }: { children: ReactNode }) {
  const [intent, setIntent] = useState<Intent>("project");
  return <IntentContext value={{ intent, setIntent }}>{children}</IntentContext>;
}

type ContactLinkProps = { intent: Intent; className?: string; children: ReactNode };

/** Menuju formulir kontak dengan topik yang sudah terpilih. */
export function ContactLink({ intent, className = "btn", children }: ContactLinkProps) {
  const { setIntent } = useContactIntent();
  return (
    <a href="#contact" className={className} onClick={() => setIntent(intent)}>
      {children}
    </a>
  );
}
