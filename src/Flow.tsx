// Raw paths converge behind the lakehouse and leave as parallel outputs.
const routes = [
  "M-10 83 L55 110 96 59 148 140 198 102 247 180 305 92 350 154 404 81 449 143 503 104 560 158 611 121 672 154 H850 C1015 154 1010 88 1190 88 H1450",
  "M-10 240 L64 197 112 263 177 169 216 222 270 132 326 226 372 170 430 238 488 174 540 212 587 162 625 189 674 166 H850 C1015 166 1010 232 1190 232 H1450",
];
// The left paths change order. On the right each bundle keeps a fixed spacing.
export function Flow() {
  return (
    <svg
      aria-hidden="true"
      className="flow"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      fill="none"
    >
      {Array.from({ length: 39 }, (_, i) => {
        const t = i / 38;
        const y = 145 + 30 * t;
        return (
          <g key={i} stroke="#28746d" strokeOpacity="0.55" strokeWidth="1">
            <path
              d={`M-10 ${32 + t * 250} C180 ${-35 + 440 * t} 235 ${383 - 485 * t} 415 ${190 - 96 * t} S555 ${y} 720 ${y}`}
            />
            <path
              d={`M720 ${y} H875 C1040 ${y} 1020 ${35 + 250 * t} 1200 ${35 + 250 * t} H1460`}
            />
          </g>
        );
      })}
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          stroke="#809591"
          strokeDasharray="2 5"
          d={`M${[135, 415, 1025, 1305][i]} 4v312`}
        />
      ))}
      {routes.map((d, i) => (
        <g
          className="route"
          key={i}
          stroke="var(--signal)"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d={d}
            strokeWidth="1.5"
            strokeOpacity=".82"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="stream"
            d={d}
            pathLength="1000"
            strokeWidth="3.5"
            strokeDasharray="24 176"
            vectorEffect="none"
          />
          <path
            className="packet"
            d={d}
            pathLength="1000"
            strokeWidth="8"
            strokeDasharray=".2 199.8"
          />
        </g>
      ))}
    </svg>
  );
}
