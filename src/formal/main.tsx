import { useEffect, useRef, useState, type MouseEvent } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/geist";
import "@fontsource/ibm-plex-mono/latin-400.css";
import { cv, profile, projects, roles, skills, type Project } from "../data";
import { ProjectScreens } from "./ProjectScreens";
import { usePortfolioMotion } from "./motion";
import "./formal.css";

function Header() {
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === "dark",
  );
  function toggleTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#F8F8F6" : "#09090B");
    try {
      localStorage.setItem("formal-theme", theme);
    } catch {
      /* Storage may be unavailable. */
    }
    setDark(!dark);
  }
  return (
    <header>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#reach">Contact</a>
      </nav>
      <div className="switches">
        <button
          className="theme"
          aria-label="Dark mode"
          aria-pressed={dark}
          onClick={toggleTheme}
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="8" />
            <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
          </svg>
        </button>
        <a className="room-link" href="/room/">
          3D Room <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="name">
      <Header />
      <img
        className="portrait"
        src="/art/formal-portrait.webp"
        alt="Ansh Shrestha"
        width="604"
        height="808"
        fetchPriority="high"
      />
      <div className="hero-copy">
        <div>
          <p className="eyebrow">{profile.location}</p>
          <h1 id="name">
            Ansh
            <br />
            Shrestha
          </h1>
        </div>
        <p className="positioning">
          <strong>{profile.title}.</strong> {profile.positioning}
        </p>
      </div>
    </section>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const fragment = "#work/" + project.id;
  const [{ open: expanded, animate }, setDisclosure] = useState(() => ({
    open: location.hash === fragment,
    animate: false,
  }));
  const heading = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const [previewing, setPreviewing] = useState(false);
  const open = expanded || previewing;
  const [closing, setClosing] = useState(false);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  useEffect(() => {
    if (!previewing) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape" || document.querySelector("dialog[open]"))
        return;
      if (heading.current?.closest("article")?.contains(document.activeElement))
        heading.current.focus({ preventScroll: true });
      setPreviewing(false);
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [previewing]);

  useEffect(() => {
    function revealLinkedProject() {
      if (location.hash !== fragment) return;
      setDisclosure({ open: true, animate: false });
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "start" });
    }
    revealLinkedProject();
    window.addEventListener("hashchange", revealLinkedProject);
    return () => window.removeEventListener("hashchange", revealLinkedProject);
  }, [fragment]);

  function toggleProject(event: MouseEvent<HTMLButtonElement>) {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = undefined;
    setPreviewing(false);
    setClosing(open && event.detail > 0);
    setDisclosure({ open: !open, animate: event.detail > 0 });
    if (!open || location.hash === fragment) {
      history.replaceState(history.state, "", open ? "#work" : fragment);
    }
  }
  return (
    <article
      className="project"
      onPointerMove={(event) => {
        // A collapsing panel can move other rows under a stationary pointer.
        if (
          event.pointerType !== "mouse" ||
          open ||
          hoverTimer.current ||
          !matchMedia("(hover: hover) and (pointer: fine)").matches
        )
          return;
        hoverTimer.current = window.setTimeout(() => setPreviewing(true), 150);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        window.clearTimeout(hoverTimer.current);
        hoverTimer.current = undefined;
        const row = event.currentTarget;
        if (
          !previewing ||
          row.querySelector("dialog[open], .case :focus-visible")
        )
          return;

        // Keep the next heading under the pointer as this preview shrinks.
        if (
          event.relatedTarget instanceof Element &&
          event.relatedTarget.closest(".project") &&
          event.clientY >= row.getBoundingClientRect().bottom - 1
        ) {
          const panel = document.getElementById(project.id)!;
          let height = panel.clientHeight;
          const observer = new ResizeObserver(() => {
            const next = panel.clientHeight;
            if (next > height) return observer.disconnect();
            window.scrollBy(0, next - height);
            height = next;
            if (!height) observer.disconnect();
          });
          observer.observe(panel);
        }
        setClosing(true);
        setPreviewing(false);
      }}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(event.relatedTarget) &&
          !event.currentTarget.matches(":hover")
        )
          setPreviewing(false);
      }}
    >
      <h3>
        <button
          className="project-row"
          aria-expanded={open}
          aria-controls={project.id}
          ref={heading}
          onClick={toggleProject}
        >
          <span className="number">{String(index + 1).padStart(2, "0")} /</span>
          <span className="project-title">{project.title}</span>
          <span className="project-meta">
            {project.contribution}
            <small>{project.stack}</small>
          </span>
          <span className="year">{project.year}</span>
          <span className="expand" aria-hidden="true">
            {open ? "−" : "+"}
          </span>
        </button>
      </h3>
      <div
        id={project.id}
        className="project-panel"
        inert={!open}
        data-animate={previewing || closing || animate || undefined}
        onTransitionEnd={(event) => {
          if (event.propertyName === "opacity") setClosing(false);
        }}
      >
        <div>
          {(open || closing) && (
            <div className="case">
              <div>
                <h4>{project.summary}</h4>
                <p>{project.detail}</p>
                <div className="links">
                  <a href={"/room/#projects/" + project.id}>
                    View in 3D Room ↗
                  </a>
                  <a href={project.repo}>Source code ↗</a>
                  {project.live && <a href={project.live}>Live project ↗</a>}
                </div>
              </div>
              <ProjectScreens project={project} />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function Background() {
  return (
    <section id="about" className="section">
      <h2>About & experience</h2>
      <div className="bento">
        <article>
          <h3>About</h3>
          <p>{profile.bio}</p>
        </article>
        <article className="experience">
          <h3>Experience</h3>
          {roles.map((role) => (
            <div className="role" key={role.company}>
              <span className="number">{role.dates}</span>
              <h4>{role.company}</h4>
              <strong>{role.role}</strong>
              <ul>
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </article>
        <article>
          <h3>Tech stack</h3>
          <dl>
            {skills.map(([title, description]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>
    </section>
  );
}

function App() {
  const root = useRef<HTMLElement>(null);
  usePortfolioMotion(root);

  return (
    <main ref={root}>
      <Hero />
      <div className="content">
        <section id="work" className="section">
          <h2>Selected work</h2>
          {projects.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))}
        </section>
        <Background />
        <footer id="reach">
          <h2>Contact</h2>
          <a className="email" href={"mailto:" + profile.email}>
            {profile.email} ↗
          </a>
          <div className="links">
            <a href={profile.github}>GitHub ↗</a>
            <a href={profile.linkedin}>LinkedIn ↗</a>
            <a href={cv} download>
              Résumé ↓
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
