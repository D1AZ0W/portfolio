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
      <ol className="pillars">
        {skills.map(([name], i) => (
          <li key={name}>
            <span className="number">#0{i + 1}</span>
            {name}
          </li>
        ))}
      </ol>
    </section>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const fragment = "#work/" + project.id;
  const [{ open, animate }, setDisclosure] = useState(() => ({
    open: location.hash === fragment,
    animate: false,
  }));
  const heading = useRef<HTMLButtonElement>(null);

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
    setDisclosure({ open: !open, animate: !open && event.detail > 0 });
    if (!open || location.hash === fragment) {
      history.replaceState(history.state, "", open ? "#work" : fragment);
    }
  }
  return (
    <article className="project">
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
      <div id={project.id} hidden={!open}>
        {open && (
          <div className="case" data-animate={animate || undefined}>
            <div>
              <h4>{project.summary}</h4>
              <p>{project.detail}</p>
              <div className="links">
                <a href={"/room/#projects/" + project.id}>View in 3D Room ↗</a>
                <a href={project.repo}>Source code ↗</a>
                {project.live && <a href={project.live}>Live project ↗</a>}
              </div>
            </div>
            <ProjectScreens project={project} />
          </div>
        )}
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
