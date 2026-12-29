import { useLayoutEffect, useRef, useState } from "react";

// Connect actual link centres to the scroll destinations of their sections.
export function usePipeline(names: string[]) {
  const rail = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(names[0]);
  useLayoutEffect(() => {
    const line = rail.current!,
      header = line.closest("header")!;
    const links = Array.from(
      header.querySelectorAll("nav a"),
    ) as HTMLAnchorElement[];
    const sections = names.map((name) => document.getElementById(name)!);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let stops: number[] = [],
      centres: number[] = [];
    function update() {
      const y = Math.max(0, window.scrollY);
      let i = 0;
      while (i < stops.length - 1 && y >= stops[i + 1] - 1) i++;
      const fraction =
        reduce.matches || i === stops.length - 1
          ? 0
          : Math.min(
              1,
              Math.max(
                0,
                (y - stops[i]) / Math.max(1, stops[i + 1] - stops[i]),
              ),
            );
      const x =
        centres[i] + fraction * ((centres[i + 1] ?? centres[i]) - centres[i]);
      line.style.setProperty("--travel", x + "px");
      setCurrent(names[i]);
    }
    function measure() {
      const box = header.getBoundingClientRect();
      const end = Math.max(
        0,
        document.documentElement.scrollHeight - innerHeight,
      );
      stops = sections.map((el) =>
        Math.min(
          end,
          Math.max(0, el.getBoundingClientRect().top + scrollY - box.height),
        ),
      );
      const compact = matchMedia("(max-width:950px)").matches;
      const points = links.map((link, i) => {
        const r = link.getBoundingClientRect();
        return compact
          ? box.width * (0.055 + (0.89 * i) / (links.length - 1))
          : r.left - box.left + r.width / 2;
      });
      centres = points.map((p) => p - points[0]);
      line.style.left = points[0] + "px";
      line.style.width = centres.at(-1) + "px";
      centres.forEach(
        (x, i) => ((line.children[i] as HTMLElement).style.left = x + "px"),
      );
      update();
    }
    measure();
    const observer = new ResizeObserver(measure);
    [header, ...links, ...sections].forEach((el) => observer.observe(el));
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    reduce.addEventListener("change", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      reduce.removeEventListener("change", update);
    };
  }, [names]);
  return { rail, current };
}
