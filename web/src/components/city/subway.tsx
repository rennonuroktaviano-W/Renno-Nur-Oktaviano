"use client";

import { useRef, type ReactNode } from "react";
import { Bird } from "@/components/city/bird";
import { Renno } from "@/components/city/renno";
import { usePauseOffscreen } from "@/hooks/use-pause-offscreen";
import { siteConfig } from "@/lib/config";

/** Stasiun bawah tanah di ujung halaman. Kereta datang, berhenti sebentar, lalu berangkat. */
export function Subway() {
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="station relative h-[20em] overflow-hidden text-[clamp(11px,1.15vw,17px)]"
    >
      <div className="absolute inset-x-0 top-0 h-[1.6em] bg-teal" />
      <div className="absolute inset-x-0 top-[1.6em] h-[0.5em] bg-coral" />
      <p className="display absolute top-[6.6em] left-1/2 -translate-x-1/2 border-[0.35em] border-coral bg-ink px-[1em] py-[0.5em] text-[1.2em] sm:text-[1.7em] whitespace-nowrap text-white outline-[0.25em] outline-teal">
        {siteConfig.name}
      </p>

      <div className="subway absolute right-[4vw] bottom-[1.9em] flex items-end gap-[0.5em]">
        <Car>
          <Pane />
          <Door />
          <Pane>
            <Bird className="absolute top-[1.2em] left-[-0.5em] w-[8em]" />
          </Pane>
          <Door />
          <Pane />
        </Car>
        <Car>
          <Pane>
            <Bird className="absolute top-[1.6em] left-[-1em] w-[7.5em]" />
          </Pane>
          <Door />
          <Pane />
          <Door />
          <Pane />
        </Car>
        <Car front>
          <Pane />
          <Door />
          <Pane wide>
            <Renno className="absolute top-[0.35em] left-[1.1em] w-[7.6em]" />
          </Pane>
          <Door />
          <Pane wide>
            <Bird className="absolute top-[0.9em] left-[-0.4em] w-[9em]" />
          </Pane>
        </Car>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[2.2em] bg-pistachio platform" />
    </div>
  );
}

/** Hanya penumpang gerbong depan yang bergerak supaya tetap ringan di HP. */
function Car({ front, children }: { front?: boolean; children: ReactNode }) {
  return (
    <div
      className={`relative flex h-[14em] shrink-0 items-start gap-[1.1em] bg-coral px-[1.4em] pt-[2em] ${
        front ? "rounded-[1.2em_6em_0.6em_0.6em] pr-[2.2em]" : "rounded-[1.2em_1.2em_0.6em_0.6em] [--play:paused]"
      }`}
    >
      <div className="absolute inset-x-0 bottom-[2.4em] h-[1.1em] bg-ink" />
      <div className="absolute inset-x-0 bottom-[1.3em] h-[0.5em] bg-pistachio" />
      {!front && <div className="absolute bottom-[1.3em] left-full h-[10.5em] w-[0.5em] bg-ink" />}
      {front && (
        <>
          <div className="absolute right-[0.5em] bottom-[4.2em] h-[1.5em] w-[0.9em] rounded-full bg-pistachio" />
          <div className="beam absolute bottom-[1.4em] left-full h-[7em] w-[14em]" />
        </>
      )}
      {children}
    </div>
  );
}

function Pane({ wide, children }: { wide?: boolean; children?: ReactNode }) {
  return (
    <div
      className={`relative h-[6.6em] shrink-0 overflow-hidden rounded-[0.8em] bg-periwinkle ${wide ? "w-[9em]" : "w-[6.4em]"}`}
    >
      <div className="absolute inset-x-0 top-0 h-[0.6em] bg-lilac" />
      {children}
    </div>
  );
}

function Door() {
  return (
    <div className="relative z-10 flex h-[12em] shrink-0 gap-[0.25em] rounded-t-[0.7em] bg-ink p-[0.3em] pb-0">
      {[0, 1].map((leaf) => (
        <div key={leaf} className="h-full w-[2.5em] rounded-t-[0.5em] bg-[#ff9478] px-[0.5em] pt-[1.2em]">
          <div className="h-[4.4em] rounded-[0.4em] bg-lilac" />
        </div>
      ))}
    </div>
  );
}
