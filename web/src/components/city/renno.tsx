const skin = "#cf966a";
const shade = "#ad7449";
const hair = "#1a1224";
const shirt = "#f7f4ff";
const fold = "#cdc5ea";
const tie = "#35595f";

/** Karakter Renno di balik tembok atap. Tangannya melambai dan matanya mengikuti kursor. */
export function Renno({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="Illustration of Renno waving"
      viewBox="0 0 280 290"
      className={`greet-person overflow-visible ${className ?? ""}`}
    >
      {/* Badan */}
      <path fill={shade} d="M108 150h44v58h-44z" />
      <path fill={shirt} d="M42 290c0-52 8-74 46-86l22-12 20 26 20-26 22 12c38 12 46 34 46 86z" />
      <path d="M64 290c2-18 0-28-4-38M196 290c-2-18 0-28 4-38" fill="none" stroke={fold} strokeWidth="4" strokeLinecap="round" />
      <path fill={skin} d="M112 184h36l-18 34z" />
      <path fill={tie} d="M123 226h14l11 64h-36z" />
      <path fill="#274349" d="M118 210h24l-5 18h-14z" />
      <path fill="#fff" stroke={fold} strokeWidth="3" strokeLinejoin="round" d="M108 180l-20 22 14 32 28-20zM152 180l20 22-14 32-28-20z" />

      {/* Kepala */}
      <g transform="translate(130 184)">
        <g className="person-head">
          <g transform="translate(-130 -184)">
            <path
              fill={hair}
              d="M80 126c-7-3-11-9-13-17l-6 3c-7-16-8-36 0-52 8-17 24-28 44-29l-5-5c9 0 17 2 23 7 9-13 28-18 46-12 18 5 30 18 34 36l6 0c3 17 2 34-6 50l-5-3c-2 10-7 18-14 22z"
            />
            <ellipse cx="81" cy="121" rx="10" ry="15" fill={shade} />
            <ellipse cx="179" cy="121" rx="10" ry="15" fill={shade} />
            <path fill={skin} d="M83 70h94v44c0 27-7 45-23 57-15 12-33 12-48 0-16-12-23-30-23-57z" />
            <path
              fill={hair}
              d="M78 114c-5-20-1-42 12-54 24-14 62-14 82 2 11 12 14 34 10 52-2-12-6-20-13-25 1 5 1 8 0 11-7-9-17-13-26-22-3 5-8 8-14 9 2-3 3-5 3-8-9 8-19 10-29 10 1 3 1 5-1 8-12 0-20 6-24 17z"
            />
            <path
              d="M112 40c-15 2-27 10-33 23M128 36c18-4 38 4 47 19M130 48c15-1 27 3 36 12M108 53c-8 2-14 6-18 12M150 30c8 0 16 4 21 10"
              fill="none"
              stroke="#46365a"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            <path d="M97 105q11-5 23-1M140 104q12-4 23 1" fill="none" stroke={hair} strokeWidth="5.5" strokeLinecap="round" />
            <path fill="#fff" d="M97 119q12-11 24 0-12 9-24 0zM139 119q12-11 24 0-12 9-24 0z" />
            <g fill="#24140f" style={{ transform: "translate(calc(var(--ex, 0px) * 0.6), calc(var(--ey, 0px) * 0.3))" }}>
              <circle cx="109" cy="118" r="5.5" />
              <circle cx="151" cy="118" r="5.5" />
            </g>
            <path d="M96 119q13-12 26 0M138 119q13-12 26 0" fill="none" stroke={hair} strokeWidth="3.5" strokeLinecap="round" />
            {/* Kelopak saat berkedip */}
            <g className="lid" opacity="0">
              <path fill={skin} d="M94 108h30v18H94zM136 108h30v18h-30z" />
              <path d="M97 119q12 7 24 0M139 119q12 7 24 0" fill="none" stroke={hair} strokeWidth="3.5" strokeLinecap="round" />
            </g>

            <path fill={shade} opacity="0.45" d="M124 122q6-4 12 0l7 14q2 8-6 8-7 4-14 0-8 0-6-8z" />
            <path d="M118 139q-1 6 6 5 6 4 12 0 7 1 6-5" fill="none" stroke={shade} strokeWidth="4" strokeLinecap="round" />
            <path d="M112 151q18-5 36 0" fill="none" stroke="#5b3a2a" strokeWidth="4" strokeLinecap="round" opacity="0.35" />
            <path fill="#bd6a5e" d="M110 156q11-2 20 1 9-3 20-1-20 20-40 0z" />
            <path d="M106 153q24 13 48 0" fill="none" stroke="#6b3329" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      </g>

      {/* Tangan yang melambai */}
      <path d="M66 232L36 262" stroke={fold} strokeWidth="42" strokeLinecap="round" />
      <path d="M66 230L36 260" stroke={shirt} strokeWidth="37" strokeLinecap="round" />
      <g transform="translate(34 260)">
        <g className="person-wave">
          <path d="M0 0L-8-50" stroke={shirt} strokeWidth="35" strokeLinecap="round" />
          <path d="M-26-54l34-5" stroke={fold} strokeWidth="5" strokeLinecap="round" />
          <path d="M-9-66L-12-84" stroke={skin} strokeWidth="24" strokeLinecap="round" />
          <path
            d="M-20-88l-7-18M-12-90l-3-23M-3-90l3-21M2-78l13-13"
            stroke={skin}
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path d="M-15-84l-2-10M-7-85l1-10" stroke={shade} strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>

      {/* Tangan di dekat laptop */}
      <path d="M194 232l28 36 32 4" fill="none" stroke={fold} strokeWidth="42" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M194 230l28 38 30 3" fill="none" stroke={shirt} strokeWidth="37" strokeLinecap="round" strokeLinejoin="round" />
      <g className="jig">
        <path d="M268 272h12M272 281h12" stroke={skin} strokeWidth="13" strokeLinecap="round" />
      </g>
    </svg>
  );
}
