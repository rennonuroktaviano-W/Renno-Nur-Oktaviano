import type { ReactNode } from "react";
import type { ModuleArtName } from "@/types/project";

const ink = "#2b0f3a";
const white = "#ffffff";
const coral = "#ff6d4d";

/** Ilustrasi kecil tiap fitur, digambar di kotak 120 x 120 di atas lingkaran warna. */
const art: Record<ModuleArtName, ReactNode> = {
  order: (
    <>
      <path fill={ink} d="M30 78h60v8H30z" />
      <g className="jig">
        <path fill={white} d="M37 74a23 23 0 0 1 46 0z" />
        <circle cx="60" cy="47" r="5" fill={coral} />
      </g>
    </>
  ),
  cashier: (
    <>
      <path d="M60 52v10" stroke={ink} strokeWidth="6" />
      <rect x="40" y="32" width="40" height="20" rx="4" fill={white} />
      <path className="typing" d="M46 42h26" stroke={coral} strokeWidth="5" />
      <path fill={ink} d="M38 60h44l8 28H30z" />
      <path d="M46 69h28M43 78h34" stroke={white} strokeWidth="5" strokeDasharray="6 5" />
    </>
  ),
  dashboard: (
    <>
      <path fill={ink} d="M54 76h12v10H54zM44 84h32v6H44z" />
      <rect x="28" y="32" width="64" height="46" rx="7" fill={ink} />
      <path className="grow" fill={white} d="M38 54h11v16H38z" />
      <path className="grow delay-1" fill={coral} d="M54 42h11v28H54z" />
      <path className="grow delay-2" fill={white} d="M70 48h11v22H70z" />
    </>
  ),
  staff: (
    <g className="rock">
      <rect x="40" y="26" width="40" height="66" rx="9" fill={ink} />
      <rect x="45" y="33" width="30" height="50" rx="4" fill={white} />
      <circle cx="60" cy="50" r="8" fill={coral} />
      <path fill={coral} d="M47 76a13 13 0 0 1 26 0z" />
    </g>
  ),
  explore: (
    <>
      <path fill={white} d="M34 54h38v30H34z" />
      <path fill={coral} d="M28 56l25-22 25 22z" />
      <path fill={ink} d="M47 66h12v18H47z" />
      <g className="jig">
        <circle cx="76" cy="68" r="13" fill="none" stroke={ink} strokeWidth="7" />
        <path d="M85 78l11 12" stroke={ink} strokeWidth="8" strokeLinecap="round" />
      </g>
    </>
  ),
  compare: (
    <>
      <g className="jig">
        <path fill={white} d="M28 66l15-14 15 14v22H28z" />
        <path fill={ink} d="M39 74h8v14h-8z" />
      </g>
      <g className="jig delay-1">
        <path fill={coral} d="M62 66l15-14 15 14v22H62z" />
        <path fill={ink} d="M73 74h8v14h-8z" />
      </g>
      <path
        d="M44 38h32M68 30l9 8-9 8M52 30l-9 8 9 8"
        fill="none"
        stroke={ink}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  price: (
    <g className="rock">
      <path fill={white} d="M34 34h30l28 28-30 30-28-28z" />
      <circle cx="46" cy="46" r="5.5" fill={ink} />
      <path d="M57 73l17-17M50 66l9-9" stroke={coral} strokeWidth="7" strokeLinecap="round" />
    </g>
  ),
  facilities: (
    <>
      <path d="M60 50v30" stroke={ink} strokeWidth="6" />
      <g className="rock">
        <path fill={coral} d="M30 56a30 30 0 0 1 60 0z" />
        <path fill={white} d="M50 56q0-24 10-30 10 6 10 30z" />
      </g>
      <path
        d="M30 84q7.5-9 15 0t15 0 15 0 15 0"
        fill="none"
        stroke={white}
        strokeWidth="7"
        strokeLinecap="round"
      />
    </>
  ),
  residents: (
    <>
      <path fill={white} d="M30 58h34v28H30z" />
      <path fill={ink} d="M25 60l22-20 22 20z" />
      <path fill={coral} d="M70 62h22l-3 24H73z" />
      <path className="jig" d="M68 57h26M77 52h8" stroke={ink} strokeWidth="6" />
    </>
  ),
  map: (
    <>
      <path fill={white} d="M28 50l21-8 22 8 21-8v40l-21 8-22-8-21 8z" />
      <path d="M49 42v40M71 50v40" stroke={ink} strokeWidth="3" opacity="0.35" />
      <g className="pin">
        <path fill={coral} d="M60 76c-22-26-17-46 0-46s22 20 0 46z" />
        <circle cx="60" cy="47" r="6" fill={white} />
      </g>
    </>
  ),
  truck: (
    <>
      <g className="jig">
        <path fill={white} d="M24 44h40v34H24z" />
        <path fill={coral} d="M66 54h16l13 13v11H66z" />
        <path fill={ink} d="M72 59h8l7 8H72z" />
      </g>
      <circle cx="42" cy="82" r="8" fill={ink} />
      <circle cx="80" cy="82" r="8" fill={ink} />
    </>
  ),
  schedule: (
    <>
      <rect x="32" y="36" width="56" height="52" rx="8" fill={white} />
      <path fill={coral} d="M40 36h40q8 0 8 8v8H32v-8q0-8 8-8z" />
      <path d="M46 29v13M74 29v13" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      <path
        className="typing"
        d="M47 69l9 9 18-17"
        fill="none"
        stroke={ink}
        strokeWidth="7"
        strokeLinecap="round"
      />
    </>
  ),
  checkout: (
    <>
      <rect x="30" y="30" width="50" height="50" rx="7" fill={white} />
      <path
        fill={ink}
        d="M37 37h14v14H37zM59 37h14v14H59zM37 59h14v14H37zM59 59h6v6h-6zM67 67h6v6h-6z"
      />
      <g className="coin">
        <circle cx="80" cy="80" r="14" fill={coral} />
        <path d="M80 73v14" stroke={white} strokeWidth="5" strokeLinecap="round" />
      </g>
    </>
  ),
  products: (
    <>
      <path fill={coral} d="M28 60h30v28H28z" />
      <path fill={white} d="M62 60h30v28H62z" />
      <path fill={ink} d="M39 60h8v11h-8zM73 60h8v11h-8z" />
      <g className="jig">
        <path fill={white} d="M45 29h30v28H45z" />
        <path fill={coral} d="M56 29h8v11h-8z" />
      </g>
    </>
  ),
  history: (
    <>
      <circle cx="60" cy="60" r="28" fill={white} stroke={ink} strokeWidth="7" />
      <path d="M60 60V45" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      <g className="spin">
        <circle cx="60" cy="60" r="20" fill="none" />
        <path d="M60 60h15" stroke={coral} strokeWidth="6" strokeLinecap="round" />
      </g>
    </>
  ),
  store: (
    <>
      <path fill={white} d="M34 54h52v34H34z" />
      <path fill={ink} d="M42 64h15v24H42z" />
      <path fill={coral} d="M64 64h15v13H64z" />
      <g className="jig">
        <path fill={coral} d="M34 34h52l8 22H26z" />
        <path fill={white} d="M47 34h9l-2 22H42zM64 34h9l5 22H66z" />
      </g>
    </>
  ),
  transactions: (
    <g fill="none" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
      <path className="jig" stroke={white} d="M45 82V40M31 54l14-14 14 14" />
      <path className="jig delay-1" stroke={coral} d="M77 38v42M63 66l14 14 14-14" />
    </g>
  ),
  balances: (
    <>
      <path d="M60 36v50M44 88h32" stroke={ink} strokeWidth="7" strokeLinecap="round" />
      <g className="rock">
        <path d="M32 44h56" stroke={ink} strokeWidth="6" strokeLinecap="round" />
        <path fill={white} d="M22 58h28a14 14 0 0 1-28 0z" />
        <path fill={coral} d="M70 58h28a14 14 0 0 1-28 0z" />
        <path d="M36 44v14M84 44v14" stroke={ink} strokeWidth="4" />
      </g>
    </>
  ),
  reports: (
    <>
      <path fill={white} d="M36 28h34l16 16v48H36z" />
      <path fill={ink} d="M70 28l16 16H70z" />
      <path className="grow" fill={coral} d="M45 64h9v18h-9z" />
      <path className="grow delay-1" fill={ink} d="M58 54h9v28h-9z" />
      <path className="grow delay-2" fill={coral} d="M71 59h8v23h-8z" />
    </>
  ),
  targets: (
    <>
      <circle cx="56" cy="64" r="29" fill={white} />
      <circle cx="56" cy="64" r="19" fill={coral} />
      <circle cx="56" cy="64" r="9" fill={white} />
      <g className="jig">
        <path d="M56 64l28-28" stroke={ink} strokeWidth="6" strokeLinecap="round" />
        <path fill={ink} d="M80 40V28l10-7v12h12l-8 9z" />
      </g>
    </>
  ),
  attendance: (
    <>
      <path fill={ink} d="M40 86h40v6H40z" />
      <g className="pin">
        <path fill={white} d="M60 86c-33-36-26-60 0-60s33 24 0 60z" />
        <circle cx="60" cy="50" r="13" fill={coral} />
        <path d="M54 50l5 5 8-9" fill="none" stroke={white} strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </>
  ),
  payroll: (
    <>
      <path fill={white} d="M34 28h42v60l-7-6-7 6-7-6-7 6-7-6-7 6z" />
      <path d="M42 42h26M42 53h17M42 64h22" stroke={ink} strokeWidth="5" />
      <g className="coin">
        <circle cx="80" cy="72" r="14" fill={coral} />
        <path d="M80 65v14" stroke={white} strokeWidth="5" strokeLinecap="round" />
      </g>
    </>
  ),
  leave: (
    <g className="rock">
      <path d="M50 48V37h20v11" fill="none" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
      <rect x="29" y="47" width="62" height="41" rx="8" fill={coral} />
      <path fill={white} d="M42 47h8v41h-8zM70 47h8v41h-8z" />
    </g>
  ),
  tickets: (
    <>
      <path className="jig" fill={white} d="M28 34h42q6 0 6 6v18q0 6-6 6H48L36 75V64h-8q-6 0-6-6V40q0-6 6-6z" />
      <path d="M34 45h30M34 54h18" stroke={coral} strokeWidth="5" strokeLinecap="round" />
      <g className="jig delay-1">
        <path fill={ink} d="M56 62h34q6 0 6 6v12q0 6-6 6h-4v9l-11-9H56q-6 0-6-6V68q0-6 6-6z" />
        <path d="M62 74h.1M73 74h.1M84 74h.1" stroke={white} strokeWidth="7" strokeLinecap="round" />
      </g>
    </>
  ),
};

type ModuleArtProps = { name: ModuleArtName; disc: string; className?: string };

export function ModuleArt({ name, disc, className = "" }: ModuleArtProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className={className}>
      <circle cx="60" cy="60" r="60" fill={disc} />
      {art[name]}
    </svg>
  );
}
