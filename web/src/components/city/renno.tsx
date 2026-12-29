const skin = "#d69c6e";
const tan = "#c98b5f";
const shade = "#b97b50";
const hair = "#19111f";
const shirt = "#f7f4ff";
const fold = "#cdc5ea";
const cable = "M196 140C200 176 214 196 206 220S178 246 184 270 214 296 222 316 268 346 288 322 304 300 304 262";

/** Karakter Renno di balik tembok atap, memegang kopi yang beruap dan memakai headset berkabel. Matanya mengikuti kursor. */
export function Renno({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="Illustration of Renno wearing headphones and holding a cup of coffee"
      viewBox="0 0 280 290"
      className={`renno overflow-visible ${className ?? ""}`}
    >
      <g>
        <path fill={shirt} d="M50 296c-2-50 10-76 48-88l20-10h32l20 10c38 12 50 38 48 88z" />
        <path fill={shade} d="M114 166h40v36q-20 20-40 0z" />
        <path fill={skin} d="M116 192q18 12 36 0l-18 26z" />
        <path fill={fold} d="M113 190c-10 5-19 13-22 23l21 27 22-20zM155 190c10 5 19 13 22 23l-21 27-22-20z" />
        <path fill="#fff" d="M113 184c-10 5-19 13-22 23l21 27 22-20zM155 184c10 5 19 13 22 23l-21 27-22-20z" />
        <path fill="#35595f" d="M128 230h12l12 66h-36z" />
        <path fill="#274349" d="M124 213q10-4 20 0l-4 18q-6 3-12 0z" />
        <path d="M190 262c-4 12-5 22-4 34" fill="none" stroke={fold} strokeWidth="4" strokeLinecap="round" />
      </g>
      <g>
        <path d="M188 236c10 28 22 43 42 44h34" fill="none" stroke={shirt} strokeWidth="36" strokeLinejoin="round" />
        <path d="M263 264v32" stroke={fold} strokeWidth="5" strokeLinecap="round" />
        <path className="jig" d="M270 272q12-4 18 2M270 281h19" fill="none" stroke={skin} strokeWidth="13" strokeLinecap="round" />
      </g>
      <Cable />
      <path d="M194 239q-5 7-8 12" stroke="#2b0f3a" strokeWidth="10" strokeLinecap="round" fill="none" />
      <g transform="translate(134 182)">
        <g className="person-head">
          <g transform="translate(-134 -182)">
            <path fill={hair} d="M82 126c-7-3-12-9-14-17l-7 2c-6-20-4-42 7-57l-6-1c10-17 28-27 48-27l-3-6c12-1 22 2 30 8 12-9 32-10 46-3l7-4c0 4-1 6-2 8 14 9 22 22 25 37l5 0c2 17-1 33-8 46l-5-3c-3 9-8 14-15 17z" />
            <ellipse cx="82" cy="126" rx="10" ry="14" fill={tan} />
            <ellipse cx="186" cy="126" rx="10" ry="14" fill={tan} />
            <path fill={skin} d="M84 90c0-34 100-34 100 0v32c0 34-20 56-50 56s-50-22-50-56z" />
            <path fill={hair} d="M83 126c-13-44 9-84 51-84 40 0 64 38 51 84-5-7-8-15-9-24-3 0-6 0-9-2 1-3 1-5 0-8-10-1-20-7-27-15-1 5 1 10 5 14-11-2-19-8-24-16-3 7-7 12-13 16 1-4 1-7 0-10-5 9-10 14-17 18-5 8-7 17-8 27z" />
            <path fill="#3a2a50" d="M80 66c7-15 20-25 37-27-12 7-20 16-25 28-3 5-14 6-12-1zM98 72c4-10 11-18 21-23-7 8-11 15-13 23-2 4-9 4-8 0zM143 40c20-3 38 8 46 27 2 5-4 7-7 3-9-14-22-22-38-24-4-1-5-5-1-6zM146 54c11 1 20 7 26 16-9-5-17-8-26-9-4-1-4-7 0-7z" />
            <path d="M99 111q12-7 23-1M146 110q11-6 23 1" fill="none" stroke={hair} strokeWidth="6" strokeLinecap="round" />
            <g style={{ transform: "translate(calc(var(--ex, 0px) * 0.7), calc(var(--ey, 0px) * 0.5))" }}>
              <ellipse cx="111" cy="128" rx="6.5" ry="8.5" fill={hair} />
              <ellipse cx="157" cy="128" rx="6.5" ry="8.5" fill={hair} />
              <circle cx="113.5" cy="124.5" r="2.5" fill="#fff" />
              <circle cx="159.5" cy="124.5" r="2.5" fill="#fff" />
            </g>
            {/* Kelopak saat berkedip */}
            <g className="lid" opacity="0">
              <path fill={skin} d="M97 116h28v24H97zM143 116h28v24h-28z" />
              <path d="M102 129q9 7 18 0M148 129q9 7 18 0" fill="none" stroke={hair} strokeWidth="4.5" strokeLinecap="round" />
            </g>
            <ellipse cx="98" cy="145" rx="9" ry="5.5" fill="#ff6d4d" opacity=".3" />
            <ellipse cx="170" cy="145" rx="9" ry="5.5" fill="#ff6d4d" opacity=".3" />
            <path d="M128 140q6 6 12 0" fill="none" stroke={shade} strokeWidth="4.5" strokeLinecap="round" />
            <path d="M120 151q7-3 12-1M148 151q-7-3-12-1" fill="none" stroke="#5b3a2a" strokeWidth="3.5" strokeLinecap="round" opacity=".4" />
            <path d="M118 156q16 14 32 0" fill="none" stroke="#6b3329" strokeWidth="4" strokeLinecap="round" />
            {/* Headset */}
            <g fill="none" strokeLinecap="round">
              <path d="M67 112C46-10 222-10 201 112" stroke="#2b0f3a" strokeWidth="15" />
              <path d="M67 112C46-10 222-10 201 112" stroke="#dcf27a" strokeWidth="10" />
              <path d="M104 33Q134 15 164 33" stroke="#ff6d4d" strokeWidth="13" />
              <path d="M196 148v11" stroke="#2b0f3a" strokeWidth="9" />
            </g>
            <path fill="#2b0f3a" d="M80 104q7 0 7 7v28q0 7-7 7t-7-7v-28q0-7 7-7zM188 104q7 0 7 7v28q0 7-7 7t-7-7v-28q0-7 7-7z" />
            <rect x="53" y="98" width="26" height="54" rx="13" fill="#dcf27a" />
            <rect x="189" y="98" width="26" height="54" rx="13" fill="#dcf27a" />
            <g fill="#ff6d4d">
              <rect className="beat" x="59" y="109" width="12" height="32" rx="6" />
              <rect className="beat" x="197" y="109" width="12" height="32" rx="6" />
            </g>
          </g>
        </g>
      </g>
      {/* Not musik dari headset */}
      <g fill="#2b0f3a">
        <path className="note" d="M232 92V62l22-6v29a8 7 0 1 1-5-6V67l-12 3v23a8 7 0 1 1-5-1z" />
        <path className="note delay-2" d="M262 134v-30q12 3 13 15-4-6-8-6v22a8 7 0 1 1-5-1z" />
      </g>
      <g>
        <path d="M76 240c-8 24-22 44-38 50" fill="none" stroke={shirt} strokeWidth="38" strokeLinecap="round" />
        <path d="M82 256c-3 13-8 24-15 33" fill="none" stroke={fold} strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* Tangan menggenggam gelas kopi: jari melingkar dari sisi luar, gagang di sisi badan. */}
      <g transform="translate(25 290)">
        <g className="person-cup">
          <g transform="translate(-25 -290)">
            <path d="M56 186h6q12 0 12 13t-12 13h-8" fill="none" stroke="#e4def5" strokeWidth="7" />
            <path fill="#fff" d="M8 174h50l-4 46q-1 14-14 14h-14q-13 0-14-14z" />
            <path fill="#dfd8f3" d="M46 174h12l-4 46q-1 14-14 14h-6q9-2 10-14z" />
            <ellipse cx="33" cy="174" rx="25" ry="7" fill="#fff" />
            <ellipse cx="33" cy="174.5" rx="20" ry="4.5" fill="#6b3a22" />
            <path fill={tan} d="M10 188C-2 188-7 197-6 208-5 222 8 232 13 256h25c-1-11 1-18 6-26l-20-34z" />
            <path d="M4 194q18-4 35 1M1 205q20-3 41 1M3 216q20-2 38 1M9 227q14-2 27 0" fill="none" stroke={shade} strokeWidth="13" strokeLinecap="round" />
            <path d="M4 193q18-4 35 1M1 204q20-3 41 1M3 215q20-2 38 1M9 226q14-2 27 0" fill="none" stroke={skin} strokeWidth="10.5" strokeLinecap="round" />
            <path d="M39 193.5h2M42 204.5h2M41 215.5h2M36 225.5h1.5" stroke="#f0c39c" strokeWidth="5.5" strokeLinecap="round" />
            <path fill={shirt} d="M4 250q21 7 42 0v90H6z" />
            <path d="M4 250q21 7 42 0" fill="none" stroke={fold} strokeWidth="5" strokeLinecap="round" />
            <g transform="translate(-16 2)" fill="none" stroke="#fff" strokeWidth="7.5" strokeLinecap="round">
              <path className="aroma" d="M30 158c-9-11 8-17 0-30s5-15 2-22" />
              <path className="aroma delay-1" d="M43 154c-9-12 9-19 0-33s6-17 1-27" />
              <path className="aroma delay-2" d="M56 158c-9-11 8-17 0-30s5-15 2-22" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}

/** Bagian kabel yang menjuntai di depan tembok lalu masuk ke laptop. Harus memakai posisi yang sama dengan Renno. */
export function RennoCable({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 280 290" className={`pointer-events-none overflow-visible ${className ?? ""}`}>
      <clipPath id="cable-front">
        <path d="M100 262h260v120H100z" />
      </clipPath>
      <g clipPath="url(#cable-front)">
        <Cable />
      </g>
    </svg>
  );
}

function Cable() {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={cable} stroke="#2b0f3a" strokeWidth="9" />
      <path d={cable} stroke="#ff6d4d" strokeWidth="5.5" />
      <path className="signal" d={cable} pathLength="100" stroke="#dcf27a" strokeWidth="5.5" strokeDasharray="5 45" opacity="0" />
    </g>
  );
}
