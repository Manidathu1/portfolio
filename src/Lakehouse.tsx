import { useState } from "react";
import { Flow } from "./Flow";

const stages = [
  "Bronze · Raw records",
  "Silver · Clean records",
  "Gold · Revenue totals",
];

export function Lakehouse() {
  const [active, setActive] = useState(0);
  return (
    <div
      className="plate"
      onPointerMove={(e) => {
        if (
          e.pointerType !== "mouse" ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const node = e.currentTarget,
          rect = node.getBoundingClientRect();
        const dx = (e.clientX - rect.left) / rect.width - 0.5,
          dy = (e.clientY - rect.top) / rect.height - 0.5;
        node.style.setProperty(
          "--tilt",
          `translate(${dx * 34}px,${dy * 14}px) rotateX(${-dy * 32}deg) rotateY(${dx * 42}deg)`,
        );
      }}
      onPointerLeave={(e) => e.currentTarget.style.removeProperty("--tilt")}
    >
      <Flow />
      <button
        className="lake"
        onClick={() => setActive((active + 1) % 3)}
        aria-label="Explore the next lakehouse layer"
        aria-describedby="layer"
      >
        <svg viewBox="0 0 300 254" aria-hidden="true">
          {stages.map((name, i) => {
            const lit = active === i;
            return (
              <g key={name} transform={`translate(150 ${180 - i * 56})`}>
                <g
                  className="slab"
                  style={{ transform: lit ? "translateY(-9px)" : "none" }}
                  stroke="var(--ink)"
                  strokeLinejoin="round"
                  strokeWidth="1.6"
                >
                  <path
                    d="M-122 0 0 55 122 0V16L0 71 -122 16Z"
                    fill={lit ? "#a93e19" : "#103f3b"}
                  />
                  <path
                    d="M0 55 122 0V16L0 71Z"
                    fill={lit ? "#f87a45" : "#39736b"}
                  />
                  <path
                    d="M-122 0 0 -55 122 0 0 55Z"
                    fill={lit ? "#ff915e" : i === 2 ? "#e6eee3" : "#accdc0"}
                  />
                  <g
                    transform="matrix(1 .45 -1 .45 0 -55)"
                    strokeWidth="1"
                    strokeOpacity=".44"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <path
                        key={n}
                        d={`M${n * 20.33} 0v122M0 ${n * 20.33}h122`}
                      />
                    ))}
                    {[
                      [1, 1],
                      [3, 2],
                      [2, 4],
                      [4, 3],
                    ].map(([x, y]) => (
                      <rect
                        key={x}
                        x={x * 20.33}
                        y={y * 20.33}
                        width="20"
                        height="20"
                        fill={lit ? "#103f3b" : "#51887e"}
                      />
                    ))}
                  </g>
                  <g fill="white" stroke="none">
                    {[0, 1, 2].map((j) => (
                      <circle
                        key={j}
                        cx={-106 + j * 9}
                        cy={15 + j * 4}
                        r="2.1"
                      />
                    ))}
                  </g>
                </g>
              </g>
            );
          })}
        </svg>
        <span id="layer" aria-live="polite">
          {stages[active]} →
        </span>
      </button>
    </div>
  );
}
