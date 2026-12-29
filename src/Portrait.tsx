import { useState, type PointerEvent } from "react";
import { profile } from "./data";

export function Portrait() {
  const [colour, setColour] = useState(false);

  function lean(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "touch") return;
    const surface = event.currentTarget;
    surface.dataset.hovering = "true";
    // Measure the fixed button so the moving image never shifts the pivot.
    const box = surface.getBoundingClientRect();
    const x = (2 * (event.clientX - box.left)) / box.width - 1;
    const y = (2 * (event.clientY - box.top)) / box.height - 1;
    surface.style.setProperty(
      "--lean",
      `translate3d(${x * 6}px, ${y * 6 - 4}px, 8px) rotateX(${y * 8}deg) rotateY(${-x * 9}deg)`,
    );
  }

  function reset(event: PointerEvent<HTMLButtonElement>) {
    const surface = event.currentTarget;
    delete surface.dataset.hovering;
    surface.style.removeProperty("--lean");
    if (event.pointerType === "mouse") setColour(false);
  }

  return (
    <figure className="portrait">
      <button
        type="button"
        aria-label={`Show ${profile.name}’s portrait in colour`}
        aria-pressed={colour}
        onPointerEnter={lean}
        onPointerMove={lean}
        onPointerLeave={reset}
        onPointerCancel={reset}
        onClick={() => setColour((value) => !value)}
        onBlur={() => setColour(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setColour(false);
        }}
      >
        <img
          src="./portrait.webp"
          loading="lazy"
          alt={profile.name}
          width="720"
          height="900"
          draggable={false}
        />
      </button>
    </figure>
  );
}
