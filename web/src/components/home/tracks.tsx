const tracks = [
  {
    color: "#0062cf",
    d: "M-20 60H470L590 180H900L1010 70H1460",
    stations: [
      [180, 60],
      [745, 180],
      [1230, 70],
    ],
    seconds: 9,
  },
  {
    color: "#ff6319",
    d: "M-20 130H400L490 220H960L1070 110H1460",
    stations: [
      [250, 130],
      [650, 220],
      [1310, 110],
    ],
    seconds: 12,
  },
  {
    color: "#fccc0a",
    d: "M-20 250H610L720 140H820L930 250H1460",
    stations: [
      [350, 250],
      [770, 140],
      [1120, 250],
    ],
    seconds: 10,
  },
];

/** Tiga jalur ala peta subway; garis putih yang bergerak adalah keretanya. */
export function Tracks() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 300"
      preserveAspectRatio="xMidYMid slice"
      className="block h-[clamp(150px,27svh,320px)] w-full"
      fill="none"
      strokeLinejoin="round"
    >
      {tracks.map((track, index) => (
        <g key={track.color}>
          <path
            d={track.d}
            pathLength={1}
            stroke={track.color}
            strokeWidth={16}
            className="track"
            style={{ animationDelay: `${500 + index * 220}ms` }}
          />
          <path
            d={track.d}
            pathLength={1}
            stroke="#ffffff"
            strokeWidth={7}
            className="train"
            style={{
              animationDuration: `${track.seconds}s`,
              animationDelay: `${2200 + index * 900}ms`,
            }}
          />
          {track.stations.map(([cx, cy], station) => (
            <circle
              key={cx}
              cx={cx}
              cy={cy}
              r={12}
              fill="#ffffff"
              stroke="#0b0b0b"
              strokeWidth={5}
              className="station"
              style={{
                animationDelay: `${900 + index * 220 + station * 350}ms`,
              }}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
