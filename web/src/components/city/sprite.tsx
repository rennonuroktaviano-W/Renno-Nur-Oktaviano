/** Semua gambar City Bird. Dipakai ulang lewat <use>, jadi cukup dimuat sekali. */
export function Sprite() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="sprite absolute">
<symbol id="bird" viewBox="0 0 290 250" overflow="visible">
<g className="hop">
<g fill="none" stroke="#ff6d4d" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
<g transform="translate(128 196)"><path className="leg-far" d="M0 0v46M-16 46h34" /></g>
<g transform="translate(160 196)"><path className="leg-near" d="M0 0v46M-16 46h34" /></g>
</g>
<path className="tail" fill="#565aa3" d="M12 158l66-36 20 52-78 12z" />
<path fill="#a9afe6" d="M58 150c10-58 72-76 114-56 38 18 52 58 34 90-18 34-88 40-118 14-20-16-32-30-30-48z" />
<g className="head">
<path fill="#0b9a86" d="M146 104c18-14 24-34 28-54l54 10c-2 34 8 66-14 102-22 18-58-8-68-58z" />
<path className="chest" fill="#f59bdb" d="M156 124c22 14 46 14 68-2 0 18-4 30-10 40-20 14-46-4-58-38z" />
<circle cx="202" cy="52" r="34" fill="#6e73c4" />
<path fill="#2b0f3a" d="M230 42l36 14-35 14z" />
<ellipse cx="234" cy="45" rx="9" ry="6" fill="#fff" />
<circle cx="216" cy="44" r="11" fill="#ff6d4d" />
<circle cx="216" cy="44" r="5.5" fill="#2b0f3a" style={{ transform: "translate(var(--ex, 0px), var(--ey, 0px))" }} />
<circle className="lid" cx="216" cy="44" r="12" fill="#6e73c4" opacity="0" />
<path d="M186 44c-4-36 22-42 36-28" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
<rect x="174" y="38" width="21" height="32" rx="10" fill="#ff6d4d" />
</g>
<g className="wing">
<path fill="#ccd0f7" d="M82 140c24-32 76-34 98-2 4 34-36 60-82 52-36-4-58-10-80-20 30-6 48-16 64-30z" />
<path d="M112 124c10 24 6 46-8 64M138 118c14 26 8 50-6 70" fill="none" stroke="#2b0f3a" strokeWidth="9" />
</g>
</g>
</symbol>
<symbol id="bird-fly" viewBox="0 0 290 250" overflow="visible">
<g className="glide">
<g transform="translate(184 116)">
<g className="flap">
<path fill="#8f95d8" d="M26 6C22-30 6-62-20-84L-78-66C-74-36-66-12-54 10-30 24 8 22 26 6z" />
<path d="M-66-16C-46-26-24-30 2-28M-72-42C-52-52-30-56-8-54" fill="none" stroke="#2b0f3a" strokeWidth="8" />
<g transform="translate(-48 -76)">
<g className="flap-tip">
<path fill="#565aa3" d="M30-6C22-46-4-78-42-96L-46-76-62-76-58-56-74-52-66-34-80-26-28 12C-8 14 16 8 30-6z" />
<path fill="#8f95d8" d="M30-6C24-34 8-56-14-70L-40-20-28 12C-8 14 16 8 30-6z" />
</g>
</g>
</g>
</g>
<path fill="#565aa3" d="M92 132L10 104 0 122 8 128-6 140 8 148 2 164 18 168 98 162z" />
<path d="M22 112l4 50" stroke="#2b0f3a" strokeWidth="8" />
<path d="M126 168l-40 12M112 162l-38 8" stroke="#ff6d4d" strokeWidth="8" strokeLinecap="round" />
<path fill="#a9afe6" d="M66 144C92 102 168 90 214 110 224 140 198 174 150 176 112 178 82 166 66 144z" />
<path fill="#0b9a86" d="M180 104C198 98 208 88 214 74L264 92C258 124 240 154 206 166 186 152 176 128 180 104z" />
<path fill="#f59bdb" d="M192 134C212 144 236 136 254 118 248 140 232 158 206 166 198 156 194 146 192 134z" />
<path d="M190 100C204 118 226 124 250 116" fill="none" stroke="#ff6d4d" strokeWidth="17" strokeLinecap="round" />
<g transform="translate(34 28)">
<circle cx="202" cy="52" r="34" fill="#6e73c4" />
<path fill="#2b0f3a" d="M230 42l36 14-35 14z" />
<ellipse cx="234" cy="45" rx="9" ry="6" fill="#fff" />
<circle cx="216" cy="44" r="11" fill="#ff6d4d" />
<circle cx="216" cy="44" r="5.5" fill="#2b0f3a" style={{ transform: "translate(var(--ex, 0px), var(--ey, 0px))" }} />
<circle className="lid" cx="216" cy="44" r="12" fill="#6e73c4" opacity="0" />
<path d="M186 44c-4-36 22-42 36-28" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
<rect x="174" y="38" width="21" height="32" rx="10" fill="#ff6d4d" />
</g>
<g transform="translate(164 122)">
<g className="flap">
<path fill="#ccd0f7" d="M26 6C22-30 6-62-20-84L-78-66C-74-36-66-12-54 10-30 24 8 22 26 6z" />
<path d="M-66-16C-46-26-24-30 2-28M-72-42C-52-52-30-56-8-54" fill="none" stroke="#2b0f3a" strokeWidth="8" />
<g transform="translate(-48 -76)">
<g className="flap-tip">
<path fill="#a9afe6" d="M30-6C22-46-4-78-42-96L-46-76-62-76-58-56-74-52-66-34-80-26-28 12C-8 14 16 8 30-6z" />
<path fill="#ccd0f7" d="M30-6C24-34 8-56-14-70L-40-20-28 12C-8 14 16 8 30-6z" />
</g>
</g>
</g>
</g>
<g transform="translate(194 106)">
<path className="scarf" fill="#ff6d4d" d="M8-8C-20-26-40 2-66-14-82-24-96-18-110-10L-104 8C-88 2-78 0-62 6-38 16-20-4 4 12z" />
<path className="scarf scarf-late" fill="#e04a2c" d="M6 0C-16-6-34 22-58 12-72 6-82 12-94 20L-86 34C-74 28-66 26-52 30-30 36-14 14 6 16z" />
</g>
</g>
</symbol>
<symbol id="scene-swasana-pos" viewBox="0 0 400 300">
<path fill="#ff6d4d" d="M0 0h400v300H0z" />
<circle cx="200" cy="150" r="126" fill="#ff9478" />
<g fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round">
<path className="steam" d="M160 96c-14-16 14-24 0-42" />
<path className="steam delay-1" d="M196 96c-14-16 14-24 0-42" />
<path className="steam delay-2" d="M232 96c-14-16 14-24 0-42" />
</g>
<g className="rock">
<path fill="none" stroke="#2b0f3a" strokeWidth="18" d="M262 142c50-10 50 60-10 56" />
<path fill="#2b0f3a" d="M122 112h152l-14 108q-4 24-28 24h-68q-24 0-28-24z" />
<path fill="#f59bdb" d="M129 158h138l-5 44H135z" />
<ellipse cx="198" cy="113" rx="76" ry="15" fill="#6b2f1d" />
</g>
<path fill="#dcf27a" d="M0 250h400v50H0z" />
<g className="jig">
<path fill="#fff" d="M30 172h62v84l-10-8-10 8-10-8-11 8-10-8-11 8z" />
<path stroke="#2b0f3a" strokeWidth="5" d="M42 190h38M42 206h28M42 222h34" />
</g>
</symbol>
<symbol id="scene-villora" viewBox="0 0 400 300">
<path fill="#19c5a3" d="M0 0h400v300H0z" />
<g className="spin">
<circle cx="300" cy="88" r="78" fill="none" stroke="#dcf27a" strokeWidth="22" strokeDasharray="14 26.840" />
</g>
<circle cx="300" cy="88" r="52" fill="#dcf27a" />
<path fill="#fff" d="M72 130h190v100H72z" />
<path fill="#ff6d4d" d="M50 134l48-54h138l48 54z" />
<path fill="#2b0f3a" d="M96 156h50v74H96zM166 156h74v48h-74z" />
<path className="twinkle" fill="#dcf27a" d="M173 163h27v34h-27z" />
<path className="twinkle-late" fill="#dcf27a" d="M206 163h27v34h-27z" />
<g className="rock">
<path fill="#2b0f3a" d="M318 236c10-40 8-70 0-96 20-8 40 0 46 22 6-30-14-44-36-38 0-20-26-32-48-20 16-2 28 6 30 18-22-6-40 6-42 28 12-14 26-18 40-12 4 32 2 64-6 98z" />
</g>
<path fill="#0b8f80" d="M0 228h400v72H0z" />
<path className="wave" fill="none" stroke="#efe4ff" strokeWidth="7" strokeLinecap="round" d="M20 250q15-12 30 0t30 0 30 0M170 272q15-12 30 0t30 0 30 0 30 0" />
</symbol>
<symbol id="scene-recytrack" viewBox="0 0 400 300">
<path fill="#dcf27a" d="M0 0h400v300H0z" />
<path fill="#b9d94e" d="M0 90h70v-40h60v70h50V30h70v80h60V60h50v40h40v120H0z" />
<path fill="#2b0f3a" d="M0 216h400v84H0z" />
<path className="road" stroke="#dcf27a" strokeWidth="9" strokeDasharray="34 26" d="M0 262h520" />
<g className="jig">
<path fill="#19c5a3" d="M84 112h150l14 106H84z" />
<path fill="#0b8f80" d="M116 112h14v106h-14zM162 112h14v106h-14z" />
<path fill="#ff6d4d" d="M250 144h46l34 40v34h-80z" />
<path fill="#fff" d="M264 156h26l22 28h-48z" />
</g>
<g>
<circle cx="130" cy="222" r="24" fill="#6e73c4" />
<circle cx="288" cy="222" r="24" fill="#6e73c4" />
<circle className="spin" cx="130" cy="222" r="11" fill="none" stroke="#fff" strokeWidth="7" strokeDasharray="12 11" />
<circle className="spin" cx="288" cy="222" r="11" fill="none" stroke="#fff" strokeWidth="7" strokeDasharray="12 11" />
</g>
<g fill="#ff6d4d">
<path className="pin" d="M50 90c-26-34-20-58 0-58s26 24 0 58z" />
<path className="pin delay-1" d="M212 82c-26-34-20-58 0-58s26 24 0 58z" />
<path className="pin delay-2" d="M356 100c-26-34-20-58 0-58s26 24 0 58z" />
</g>
</symbol>
<symbol id="scene-toko-madura" viewBox="0 0 400 300">
<clipPath id="receipt-slot">
<path d="M120 104h180v196H120z" />
</clipPath>
<path fill="#f59bdb" d="M0 0h400v300H0z" />
<path fill="#ffc4ec" d="M0 0h44l90 300H46zM150 0h60l90 300h-60zM320 0h60l90 300h-60z" />
<path fill="#2b0f3a" d="M84 40h232q16 0 16 16v64H68V56q0-16 16-16z" />
<path className="twinkle" fill="#19c5a3" d="M98 58h130v28H98z" />
<circle cx="262" cy="72" r="10" fill="#ff6d4d" />
<circle cx="292" cy="72" r="10" fill="#dcf27a" />
<path fill="#120418" d="M112 104h176v10H112z" />
<g clipPath="url(#receipt-slot)">
<g className="print">
<path fill="#fff" d="M126 110h148v158l-15-12-15 12-15-12-14 12-15-12-15 12-15-12-14 12-15-12-15 12z" />
<path stroke="#2b0f3a" strokeWidth="7" d="M144 136h62M226 136h30M144 158h46M226 158h30M144 180h70M226 180h30" />
<path fill="#2b0f3a" d="M144 200h22v22h-22zM172 200h10v10h-10zM188 208h16v14h-16zM234 200h22v22h-22zM212 200h12v8h-12z" />
</g>
</g>
</symbol>
<symbol id="scene-silka" viewBox="0 0 400 300">
<path fill="#93a4ff" d="M0 0h400v300H0z" />
<path stroke="#b9c4ff" strokeWidth="5" d="M0 70h400M0 130h400M0 190h400" />
<path className="grow" fill="#2b0f3a" d="M50 180h58v84H50z" />
<path className="grow delay-1" fill="#ff6d4d" d="M124 140h58v124h-58z" />
<path className="grow delay-2" fill="#f59bdb" d="M198 104h58v160h-58z" />
<path className="grow delay-3" fill="#dcf27a" d="M272 56h58v208h-58z" />
<path fill="#2b0f3a" d="M0 262h400v38H0z" />
<g className="coin">
<circle cx="112" cy="70" r="38" fill="#dcf27a" />
<circle cx="112" cy="70" r="25" fill="none" stroke="#2b0f3a" strokeWidth="7" />
</g>
</symbol>
<symbol id="scene-hris" viewBox="0 0 400 300">
<path fill="#dcf27a" d="M0 0h400v300H0z" />
<circle cx="205" cy="150" r="128" fill="#eef9b8" />
<g className="rock">
<rect x="138" y="26" width="138" height="248" rx="24" fill="#2b0f3a" />
<rect x="149" y="42" width="116" height="216" rx="13" fill="#19c5a3" />
<path d="M149 118h116M149 186h116M190 42v216M232 42v216" stroke="#efe4ff" strokeWidth="7" />
<circle cx="207" cy="150" r="42" fill="#f59bdb" opacity="0.75" />
<g className="pin">
<path fill="#ff6d4d" d="M207 158c-30-36-24-64 0-64s30 28 0 64z" />
<circle cx="207" cy="116" r="9" fill="#fff" />
</g>
<rect x="161" y="212" width="92" height="32" rx="16" fill="#fff" />
<path d="M190 228l10 9 19-18" fill="none" stroke="#2b0f3a" strokeWidth="6" strokeLinecap="round" />
</g>
<circle cx="78" cy="94" r="46" fill="#fff" stroke="#2b0f3a" strokeWidth="9" />
<path d="M78 94v-23" stroke="#2b0f3a" strokeWidth="8" strokeLinecap="round" />
<g className="spin">
<circle cx="78" cy="94" r="32" fill="none" />
<path d="M78 94h26" stroke="#ff6d4d" strokeWidth="6" strokeLinecap="round" />
</g>
<g className="jig">
<path fill="#fff" d="M298 128h80v112l-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8z" />
<path d="M312 148h50M312 166h34M312 184h50" stroke="#2b0f3a" strokeWidth="7" />
<circle cx="350" cy="208" r="11" fill="#ff6d4d" />
</g>
</symbol>
    </svg>
  );
}
