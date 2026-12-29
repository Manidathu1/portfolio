import { useState, useRef } from "react";

export function PipelinePulse() {
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === "dark"
  );

  const buttonRef = useRef<HTMLButtonElement>(null);
  const busy = useRef(false);

  function toggleTheme() {
    if (busy.current) return;

    const root = document.documentElement;
    const button = buttonRef.current;

    if (!button) return;

    const nextTheme = dark ? "light" : "dark";

    const rect = button.getBoundingClientRect();

    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function applyTheme() {
      root.dataset.theme = nextTheme;

      try {
        localStorage.setItem("theme", nextTheme);
      } catch {
        // Theme still works if storage is unavailable.
      }

      setDark(nextTheme === "dark");
    }

    if (reducedMotion) {
      applyTheme();
      return;
    }

    busy.current = true;

    button.classList.add("is-pulsing");

    setTimeout(() => {
      button.classList.remove("is-pulsing");
      busy.current = false;
    }, 850);

    if (
      typeof document.startViewTransition !== "function"
    ) {
      applyTheme();
      return;
    }

    root.style.setProperty("--pulse-x", `${x}px`);
    root.style.setProperty("--pulse-y", `${y}px`);
    root.style.setProperty("--pulse-radius", `${radius}px`);

    document.startViewTransition(() => {
      applyTheme();
    });
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      className="pulse-toggle"
      onClick={toggleTheme}
      aria-label={
        dark ? "Switch to light mode" : "Switch to dark mode"
      }
      aria-pressed={dark}
      title={dark ? "Light mode" : "Dark mode"}
    >
      <svg
        viewBox="0 0 84 36"
        width="84"
        height="36"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="82"
          height="34"
          rx="17"
          stroke="currentColor"
          strokeWidth="1.4"
        />

        {/* Data pipeline paths */}

        <g
          className="pulse-paths"
          strokeWidth="1.25"
          strokeLinecap="round"
        >
          <path d="M25 11 H32 C44 11 40 25 52 25 H59" />

          <path d="M25 25 H32 C44 25 40 11 52 11 H59" />

          <path d="M25 18 H59" />

          <circle cx="29" cy="11" r="2" />
          <circle cx="29" cy="25" r="2" />
        </g>

        {/* Light mode sun */}

        <circle
          className="pulse-sun"
          cx="15"
          cy="18"
          r="7"
        />

        {/* Dark mode moon */}

        <path
          className="pulse-moon"
          d="M72 10
             A8 8 0 1 0 77 23
             A8 8 0 0 1 72 10Z"
        />

        {/* Travelling data particle */}

        <circle
          className="pulse-particle"
          cx="42"
          cy="18"
          r="3"
        />

        <circle
          className="pulse-glow"
          cx="42"
          cy="18"
          r="5"
        />
      </svg>
    </button>
  );
}
