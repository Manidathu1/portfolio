import { useEffect, useState } from "react";
import { highlights } from "./data";
export function Highlights() {
  const [index, select] = useState(0);
  useEffect(() => {
    const id = window.setInterval(
      () => select((i) => (i + 1) % highlights.length),
      3500,
    );
    return () => clearInterval(id);
  }, []);
  return (
    <div className="highlights" role="group" aria-label="Career highlights">
      <div className="statements" aria-hidden="true">
        {highlights.map((line, i) => (
          <p key={line} aria-hidden={i !== index}>
            {line}
          </p>
        ))}
      </div>
      <ul className="reader">
        {highlights.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  );
}
