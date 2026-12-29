import { useState, useEffect, useRef } from "react";
export function LocalTime() {
  const [now, tick] = useState(() => new Date());
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const request = useRef(0);
  const trigger = useRef<HTMLButtonElement>(null);
  const format = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  useEffect(() => {
    const timer = window.setInterval(() => tick(new Date()), 1000);
    return () => {
      clearInterval(timer);
      request.current++;
    };
  }, []);
  function close() {
    request.current++;
    setPosition("");
    setPending(false);
    setError("");
    setOpen(false);
  }
  function locate() {
    if (!navigator.geolocation) {
      setError("Location is unavailable in this browser.");
      return;
    }
    const id = ++request.current;
    setPending(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (id !== request.current) return;
        setPending(false);
        setPosition(
          "Latitude " +
            coords.latitude.toFixed(4) +
            "° · Longitude " +
            coords.longitude.toFixed(4) +
            "°",
        );
      },
      (e) => {
        if (id !== request.current) return;
        setPending(false);
        setError(
          e.code === 1
            ? "Location access is off. Your clock still works."
            : "Could not get your location. Try again.",
        );
      },
      { timeout: 10000, maximumAge: 60000, enableHighAccuracy: false },
    );
  }
  return (
    <section
      className="clock"
      aria-label="Visitor time"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          close();
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        className="clockToggle"
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
      >
        Your time <time>{format.format(now)}</time> {open ? "−" : "+"}
      </button>
      {open && (
        <aside>
          <strong>
            {format.resolvedOptions().timeZone.replaceAll("_", " ")}
          </strong>
          <p>
            Local time comes from your device. Coordinates stay in this panel
            and clear when you close it.
          </p>
          <output>{position || error}</output>
          <button
            aria-disabled={pending}
            onClick={() => {
              if (!pending) {
                if (position) setPosition("");
                else locate();
              }
            }}
          >
            {pending
              ? "Locating…"
              : position
                ? "Clear coordinates"
                : "Show my coordinates"}
          </button>
        </aside>
      )}
    </section>
  );
}
