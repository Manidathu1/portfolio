import { useEffect } from "react";
export function useBrush() {
  useEffect(() => {
    const headings = document.querySelectorAll<HTMLElement>(
      "h1,h2,h3,h4,h5,h6,dt,.block small,.kicker",
    );
    function paint(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      const el = e.currentTarget as HTMLElement;
      const box = el.getBoundingClientRect();
      el.style.setProperty("--x", e.clientX - box.left + "px");
      el.style.setProperty("--y", e.clientY - box.top + "px");
      el.classList.add("painting");
    }
    function clear(e: PointerEvent) {
      (e.currentTarget as HTMLElement).classList.remove("painting");
    }
    headings.forEach((el) => {
      el.classList.add("brush");
      el.addEventListener("pointermove", paint);
      el.addEventListener("pointerenter", paint);
      el.addEventListener("pointerleave", clear);
      el.addEventListener("pointercancel", clear);
    });
    return () =>
      headings.forEach((el) => {
        el.removeEventListener("pointermove", paint);
        el.removeEventListener("pointerenter", paint);
        el.removeEventListener("pointerleave", clear);
        el.removeEventListener("pointercancel", clear);
      });
  }, []);
}
