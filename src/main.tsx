import { LocalTime } from "./LocalTime";
import { PipelinePulse } from "./PipelinePulse";
import { useBrush } from "./useBrush";
import { Highlights } from "./Highlights";
import { usePipeline } from "./usePipeline";
import { Portrait } from "./Portrait";
import React, { useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import { profile as p, cases, work, tools } from "./data";
import { Lakehouse } from "./Lakehouse";
import "./style.css";
const nav = [
  "Overview",
  "About",
  "Projects",
  "Experience",
  "Expertise",
  "Contact",
];
function Header() {
  const [show, set] = useState(false);
  const { rail, current } = usePipeline(nav);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <a
        href="#Overview"
        className="brand"
        aria-label="Manidathu Andriyala — Back to overview"
        onClick={() => set(false)}
      >
        <img src="./AM-Monogram.svg" width="76" height="30" alt="" />
      </a>
      <button
        className="menu"
        ref={toggle}
        aria-controls="nav"
        aria-expanded={show}
        onClick={() => set(!show)}
      >
        {show ? "Close ×" : "Menu ☰"}
      </button>
      <nav id="nav" className={show ? "open" : ""}>
        {nav.map((n) => (
          <a
            key={n}
            aria-current={n === current ? "location" : undefined}
            href={"#" + n}
            onClick={() => set(false)}
          >
            {n}
          </a>
        ))}
      </nav>
      <div ref={rail} className="pipeline" aria-hidden="true">
        {nav.map((n, i) => (
          <span key={n} className={i <= nav.indexOf(current) ? "passed" : ""} />
        ))}
      </div>
      <div className="header-actions">
        <PipelinePulse />

        <a
          className="resume"
          href={p.resume}
          target="_blank"
          rel="noopener"
        >
          Résumé <span>↗</span>
        </a>
      </div>
    </header>
  );
}
function Hero() {
  return (
    <section id="Overview">
      <div className="stage">
        <div className="kicker">
          <i />{" "}
          <span>
            {p.role} at{" "}
            <span style={{ textTransform: "none" }}>{p.company}</span>
          </span>
        </div>
        <h1>
          {p.name}
          <b>.</b>
        </h1>
        <Lakehouse />
        <Highlights />
        <a className="cta" href="#Projects">
          Explore projects <span>↓</span>
        </a>
      </div>
      <div className="status">
        <span>
          <i /> Based in {p.location}
        </span>
        <LocalTime />
        <div>
          <a href={p.github}>GitHub ↗</a>
          <a href={p.linkedin}>LinkedIn ↗</a>
        </div>
      </div>
    </section>
  );
}
function Project({ index }: { index: number }) {
  const [step, select] = useState(0);
  const c = cases[index];
  return (
    <article>
      <div>
        <small>PROJECT / 0{index + 1}</small>
        <h3>{c.title}</h3>
        <p>{c.intro}</p>
        <small>{c.tech}</small>
        {c.url && (
          <a className="repo" href={c.url}>
            View repository ↗
          </a>
        )}
      </div>
      <div className="diagram">
        <svg viewBox="0 0 480 108" fill="none" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <g
              transform={`translate(${80 + i * 160},50)`}
              key={i}
              stroke={i === step ? "#ff986c" : "#9cbbb3"}
            >
              {i < 2 && <path d="M50 0h60m-6-5 6 5-6 5" />}
              {[2, 1, 0].map((j) => (
                <path
                  key={j}
                  transform={`translate(0,${j * 12 - 12})`}
                  d="M-50 0 0 -24 50 0 0 24Z"
                  fill={i === step && j === 0 ? "#ff986c" : "#103f3b"}
                />
              ))}
            </g>
          ))}
        </svg>
        <div className="steps">
          {c.steps.map(([name], i) => (
            <button
              key={name}
              aria-pressed={i === step}
              onClick={() => select(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          <span key={step}>{c.steps[step][1]}</span>
        </p>
      </div>
    </article>
  );
}
function About() {
  return (
    <section className="block" id="About">
      <div className="identity">
        <Portrait />
        <div>
          <small>01 / {p.location}</small>
          <h2>About me</h2>
          {p.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="contacts">
            <a href={"mailto:" + p.email}>{p.email} ↗</a>
            <a href={"tel:" + p.phone.replace(/ /g, "")}>{p.phone}</a>
          </div>
          <div className="contacts">
            <a href={p.linkedin}>LinkedIn ↗</a>
            <a href={p.github}>GitHub ↗</a>
            <a href={p.resume}>Résumé ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}
function App() {
  useBrush();
  return (
    <>
      <a className="skip" href="#Projects">
        Skip to projects
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <section id="Projects" className="block dark">
          <small>02 / Selected work</small>
          <h2>Projects</h2>
          {cases.map((c, index) => (
            <Project key={c.title} index={index} />
          ))}
        </section>
        <section id="Experience" className="block">
          <small>03 / Career</small>
          <h2>Experience</h2>

          {work.map((w) => (
            <article key={w.company}>
              <div>
                <small>
                  {w.dates} · {w.place}
                </small>
                <h3>{w.company}</h3>
                {w.title}
              </div>
              <div>
                {w.points.map(([title, copy]) => (
                  <div key={title}>
                    <h4>{title}</h4>
                    <p>{copy}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>
        <section id="Expertise" className="block">
          <small>04 / Technical skills</small>
          <h2>Expertise</h2>
          <dl>
            {tools.map(([task, stack], i) => (
              <div key={task}>
                <dt>
                  <small>0{i + 1}</small>
                  {task}
                </dt>
                <dd>{stack}</dd>
              </div>
            ))}
          </dl>
          <article>
            <div>
              {p.certifications.map((c) => (
                <div key={c.name}>
                  <small>Certification / {c.issued}</small>
                  <h4>{c.name}</h4>
                </div>
              ))}
            </div>
            <div>
              <small>Education / {p.years}</small>
              <h4>{p.degree}</h4>
              {p.school}
            </div>
          </article>
        </section>
      </main>
      <footer className="block dark" id="Contact">
        <small>05 / Contact</small>
        <h2>
          Get in touch<b>.</b>
        </h2>
        <a className="email" href={"mailto:" + p.email}>
          {p.email} ↗
        </a>
        <div className="links">
          <a href={p.linkedin}>LinkedIn ↗</a>
          <a href={p.github}>GitHub ↗</a>
          <a href={p.resume}>Résumé ↗</a>
          <a href="#Overview">Top ↑</a>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
