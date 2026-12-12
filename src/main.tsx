import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/geist";
import "@fontsource/ibm-plex-mono/400.css";
import "./style.css";
import "@fontsource/press-start-2p/latin-400.css";
import "./game.css";
import { Portrait, photo } from "./Portrait";
import { Gallery } from "./Gallery";
import { chapters, cv, profile, projects, roles, skills } from "./data";

type IconName =
  | "arrow"
  | "download"
  | "pin"
  | "book"
  | "door"
  | "grid"
  | "close"
  | "external"
  | "back";
function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, string> = {
    arrow: "M4 12h15m-6-6 6 6-6 6",
    download: "M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4",
    pin: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
    book: "M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zm9 1v14",
    door: "M5 21h15M7 20V4l10-1v18m-3-10v2",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    close: "m5 5 14 14M19 5 5 19",
    external: "M5 19 18 6M7 6h11v11",
    back: "M20 12H5m6-6-6 6 6 6",
  };
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
function CV() {
  return (
    <a className="cv" href={cv} download="Ansh_Shrestha_CV.pdf">
      <Icon name="download" /> Download CV
    </a>
  );
}
function Contact() {
  const [status, set] = useState("");
  return (
    <>
      <p>
        I’m a full-stack developer in Kathmandu. I build web and mobile
        applications and tools that support people working across languages.
      </p>
      <a className="mail" href={"mailto:" + profile.email}>
        {profile.email}
      </a>
      <div className="actions">
        <a className="button" href={"mailto:" + profile.email}>
          Email Ansh <Icon name="arrow" />
        </a>
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(profile.email);
              set("Email copied");
            } catch {
              set("Select the email address above to copy it.");
            }
          }}
        >
          Copy email
        </button>
      </div>
      <small role="status">{status}</small>
      <div className="links">
        <a href={profile.github}>GitHub ↗</a>
        <a href={profile.linkedin}>LinkedIn ↗</a>
        <CV />
      </div>
    </>
  );
}
function Resume() {
  return (
    <>
      {roles.map((r) => (
        <article key={r.company}>
          <small>{r.dates}</small>
          <h3>{r.company}</h3>
          <strong>{r.role}</strong>
          <ul>
            {r.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </article>
      ))}
      <details>
        <summary>Education & certifications</summary>
        <p>BSc. CSIT · Tribhuvan University, final semester (2026).</p>
        <p>
          Software Development Fellowship, Cloco Nepal Inc. · Yatra Bus Transit
          App hackathon participation, 2026.
        </p>
      </details>
    </>
  );
}
function Content({ index }: { index: number }) {
  if (index === 1)
    return (
      <>
        <h2>Inside my room.</h2>
        <p>
          My wardrobe holds my tools, my desktop holds my projects, and the
          clipboard beside it holds my work history.
        </p>
        <div className="room-links">
          {chapters.slice(2).map(([id, name, obj]) => (
            <a key={id} href={"#" + id}>
              {obj}
              <span>{name} ↗</span>
            </a>
          ))}
        </div>
      </>
    );
  if (index === 2)
    return (
      <>
        <h2>My toolkit.</h2>
        <p>The tools I use to build, test, and ship software.</p>
        {skills.map(([title, body], i) => (
          <details id={"skill-" + i} key={title} open={i === 0}>
            <summary>{title}</summary>
            <p>{body}</p>
            {i === 1 && <a href="#projects/billdiv">See BillDiv ↗</a>}
          </details>
        ))}
      </>
    );
  if (index === 3)
    return (
      <>
        <h2>Selected work.</h2>
        <div className="project-list">
          {projects.map((p) => (
            <a key={p.id} href={"#projects/" + p.id}>
              <span>
                <strong>{p.title}</strong>
                <small>{p.category}</small>
              </span>
              <Icon name="external" />
            </a>
          ))}
        </div>
      </>
    );
  if (index === 4)
    return (
      <>
        <h2>Experience.</h2>
        <Resume />
      </>
    );
  return (
    <>
      <h2>Get in touch.</h2>
      <Contact />
      <a className="back" href="#room">
        <Icon name="back" /> Back to room
      </a>
    </>
  );
}
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function App() {
  const [reading, setReading] = useState(reduce),
    [failure, setFailure] = useState(false),
    [active, setActive] = useState(0),
    [projectIndex, setProjectIndex] = useState(0),
    [slide, setSlide] = useState(0),
    [playing, setPlaying] = useState(!reduce()),
    [expanded, setExpanded] = useState(false),
    [record, setRecord] = useState(false),
    [role, setRole] = useState(0),
    [skill, setSkill] = useState<number | null>(null),
    [mail, setMail] = useState(""),
    [menu, setMenu] = useState(false);
  const host = useRef<HTMLDivElement>(null),
    scene = useRef<ReturnType<typeof import("./room/scene").createRoom> | null>(
      null,
    ),
    progress = useRef(0);
  const lastProjectStop = 3 + projects.length - 1;
  const animateEntry = useRef(false);
  function go(id: string) {
    if (location.hash === "#" + id) route();
    else location.hash = id;
  }
  const project = projects[projectIndex];
  function step(n: number) {
    setSlide((v) => (v + n + project.slides.length) % project.slides.length);
  }
  function selectProject(i: number) {
    setProjectIndex(i);
    setSlide(0);
  }
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setMail("Email copied");
    } catch {
      setMail("Copy manually: " + profile.email);
    }
  }
  const action = useRef<(id: string) => void>(() => {});
  action.current = (id) => {
    if (id === "expand") {
      go("projects/" + project.id);
      return;
    }
    if (id === "copy-email") {
      void copyEmail();
      return;
    }
    if (id === "previous-record" || id === "next-record") {
      setRole(
        (index) =>
          (index + roles.length + (id === "next-record" ? 1 : -1)) %
          roles.length,
      );
      return;
    }
    if (id === "read-record") {
      setRecord(true);
      return;
    }
    go(id);
  };
  useEffect(() => {
    if (!((active === 3 && !reading) || expanded) || !playing) return;
    const id = setInterval(() => {
      if (!document.hidden) step(1);
    }, 4800);
    return () => clearInterval(id);
  }, [active, reading, expanded, playing, projectIndex, slide]);
  const mediaState = useRef({ projectIndex, slide, role, mail });
  mediaState.current = { projectIndex, slide, role, mail };
  useEffect(() => {
    if (active === 3) scene.current?.showSlide(projectIndex, slide);
  }, [active, projectIndex, slide]);
  useEffect(() => {
    scene.current?.showRole(role);
  }, [role]);
  useEffect(() => {
    scene.current?.showContact(
      mail.startsWith("Copy manually") ? "Select email below" : mail,
    );
  }, [mail]);
  useEffect(() => {
    if (active !== 2) setSkill(null);
    if (active !== 4) setRecord(false);
  }, [active]);
  function route() {
    const [id, item] = location.hash.slice(1).split("/");
    let ix = chapters.findIndex((c) => c[0] === id);
    if (ix < 0) ix = 0;
    setMenu(false);
    const chosen = projects.findIndex((p) => p.id === item);
    setExpanded(ix === 3 && chosen >= 0);
    if (ix === 3 && chosen >= 0 && chosen !== mediaState.current.projectIndex)
      selectProject(chosen);
    if (ix === 2 && item && /^[0-3]$/.test(item)) setSkill(Number(item));
    if (reading)
      document.getElementById("read-" + chapters[ix][0])?.scrollIntoView();
    else
      window.scrollTo({
        top:
          (ix === 3
            ? 3 + Math.max(0, chosen)
            : ix > 3
              ? ix + projects.length - 1
              : ix) * window.innerHeight,
        behavior: animateEntry.current ? "smooth" : "instant",
      });
    if (!animateEntry.current) setActive(ix);
    animateEntry.current = false;
    if (reading && id === "skills" && item && /^[0-3]$/.test(item))
      requestAnimationFrame(() => {
        const detail = document.getElementById(
          "skill-" + item,
        ) as HTMLDetailsElement | null;
        if (detail) {
          detail.open = true;
          detail.querySelector("summary")?.focus({ preventScroll: true });
          detail.scrollIntoView({ block: "nearest" });
        }
      });
  }
  function toggleMode() {
    history.replaceState(null, "", "#" + chapters[active][0]);
    setMenu(false);
    setReading(!reading);
  }
  useLayoutEffect(() => {
    route();
    addEventListener("hashchange", route);
    function scroll() {
      if (reading) {
        const sections = [...document.querySelectorAll(".read-section")];
        let i = 0;
        sections.forEach((s, n) => {
          if (s.getBoundingClientRect().top < innerHeight * 0.4) i = n;
        });
        setActive(i);
        return;
      }
      const stop = Math.max(0, scrollY / innerHeight);
      const p =
        stop <= 3
          ? stop
          : stop <= lastProjectStop
            ? 3
            : Math.min(5, 3 + stop - lastProjectStop);
      const nextIndex = Math.max(
        0,
        Math.min(projects.length - 1, Math.floor(stop - 3 + 0.4)),
      );
      if (p >= 2.6 && p < 3.6 && mediaState.current.projectIndex !== nextIndex)
        selectProject(nextIndex);
      progress.current = p;
      host.current?.parentElement?.style.setProperty(
        "--portrait-opacity",
        String(Math.max(0, 1 - p * 2.6)),
      );
      scene.current?.update(p);
      setActive(Math.min(5, Math.floor(p + 0.4)));
    }
    scroll();
    addEventListener("scroll", scroll, { passive: true });
    return () => {
      removeEventListener("hashchange", route);
      removeEventListener("scroll", scroll);
    };
  }, [reading]);
  useEffect(() => {
    if (reading) return;
    let cancelled = false;
    const fail = () => {
      if (!cancelled) {
        setFailure(true);
        history.replaceState(
          null,
          "",
          location.hash || "#" + chapters[Math.round(progress.current)][0],
        );
        setReading(true);
      }
    };
    import("./room/scene")
      .then(({ createRoom }) => {
        if (cancelled || !host.current) return;
        scene.current = createRoom(
          host.current,
          (id: string) => action.current(id),
          fail,
        );
        const current = mediaState.current;
        scene.current.showRole(current.role);
        scene.current.showContact(current.mail);
        if (progress.current >= 2.4)
          scene.current.showSlide(current.projectIndex, current.slide);
        scene.current.update(progress.current);
      })
      .catch(fail);
    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, [reading]);
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => {
      if (m.matches) setReading(true);
    };
    m.addEventListener("change", change);
    return () => m.removeEventListener("change", change);
  }, []);
  const intro = (
    <>
      <div className="place">
        <Icon name="pin" />
        Kathmandu, Nepal
      </div>
      <h1>
        Ansh
        <br /> Shrestha<span>.</span>
      </h1>
      <p className="role">Full-stack software developer</p>
      <p className="intro">
        I build web and mobile apps from my room in Kathmandu. Step inside to
        explore my work.
      </p>
      <div className="actions">
        <a
          className="button"
          href="#room"
          onClick={() => {
            animateEntry.current = !reading && !reduce();
          }}
        >
          <Icon name="door" /> Enter room <Icon name="arrow" />
        </a>
        <a className="textlink" href="#projects">
          View projects <Icon name="external" />
        </a>
      </div>
    </>
  );
  const head = (
    <header>
      <a className="brand" href="#welcome" aria-label="Ansh Shrestha, welcome">
        <img src="/key.svg" alt="" />
        Ansh Shrestha
      </a>
      <nav aria-label="Main">
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="header-actions">
        <a className="formal-exit" href="/">Exit to Formal</a>
        <CV />
        <button
          className="menu"
          aria-label="Chapter menu"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          <Icon name="grid" />
        </button>
      </div>
      {menu && (
        <div className="menu-panel">
          {chapters.map(([id, name]) => (
            <a key={id} href={"#" + id} onClick={() => setMenu(false)}>
              {name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
  return (
    <div
      onClick={(event) => {
        const link = (event.target as HTMLElement).closest<HTMLAnchorElement>(
          'a[href^="#"]',
        );
        if (
          !link ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        if (link.hash === location.hash) {
          event.preventDefault();
          route();
        } else if (link.hash.startsWith("#projects/")) {
          event.preventDefault();
          history.replaceState(null, "", "#projects");
          history.pushState({ projectLink: true }, "", link.hash);
          route();
        }
      }}
    >
      {reading && head}
      {reading ? (
        <main className="reader">
          <div id="read-welcome" className="read-section reader-intro">
            <div>{intro}</div>
            <img src={photo} alt="Ansh Shrestha outdoors in Nepal" />
          </div>
          {chapters.slice(1).map(([id, , object], i) => (
            <section className="read-section" id={"read-" + id} key={id}>
              <small>{object}</small>
              {i === 0 && (
                <img
                  className="room-still"
                  src="/art/room.webp"
                  alt="Ansh’s 3D bedroom and workstation"
                />
              )}
              <Content index={i + 1} />
            </section>
          ))}
          {!failure && (
            <button className="mode" onClick={toggleMode}>
              <Icon name="door" /> Room tour
            </button>
          )}
        </main>
      ) : (
        <main
          className="runway game"
          style={{
            height: (chapters.length + projects.length - 1) * 100 + "vh",
          }}
        >
          <div
            className="world"
            ref={host}
            aria-label="Interactive three-dimensional bedroom"
          />
          <div className={"game-hud chapter-" + active}>
            <div className="hud-top">
              <a className="game-logo" href="#welcome">
                PORTFOLIO
              </a>
              <a className="hud-button game-exit" href="/">Exit to Formal</a>
              <button
                className="hud-button"
                onClick={() => setMenu(!menu)}
                aria-expanded={menu}
              >
                ☰ &nbsp; Room map
              </button>
            </div>
            {menu && (
              <nav className="map" aria-label="Room map">
                {chapters.map(([id, name, obj], i) => (
                  <a
                    key={id}
                    href={"#" + id}
                    aria-current={active === i ? "location" : undefined}
                  >
                    {String(i + 1).padStart(2, "0")} <strong>{obj}</strong>
                    <span>{name}</span>
                  </a>
                ))}
                <CV />
                <button onClick={toggleMode}>
                  <Icon name="book" /> Read portfolio
                </button>
              </nav>
            )}
            {active === 0 && (
              <>
                <div className="opening">
                  <div className="game-loc">
                    <i /> Kathmandu, Nepal
                  </div>
                  <h1>
                    Ansh
                    <br />
                    Shrestha<span>.</span>
                  </h1>
                  <p>Full-stack software developer</p>
                  <div className="start-actions">
                    <a
                      href="#room"
                      onClick={() => {
                        animateEntry.current = !reduce();
                      }}
                    >
                      ▶ &nbsp; Enter room
                    </a>
                    <a href="#projects">View projects ↗</a>
                  </div>
                </div>
                <Portrait />
              </>
            )}
            {active > 0 && active !== 3 && (
              <div key={active} className="station">
                <small>{chapters[active][2]}</small>
                <h2>
                  {
                    [
                      "",
                      "My room",
                      "Skills",
                      "Projects",
                      "Experience",
                      "Contact",
                    ][active]
                  }
                </h2>
              </div>
            )}
            {active === 1 && (
              <div className="room-choices">
                {chapters.slice(2).map(([id, title, obj]) => (
                  <a href={"#" + id} key={id}>
                    <b>{obj}</b>
                    {title} ↗
                  </a>
                ))}
              </div>
            )}
            {active === 2 && (
              <div className="inventory-controls">
                {skill !== null && (
                  <div key={skill} className="skill-info">
                    <b>{skills[skill][0]}</b>
                    <p>{skills[skill][1]}</p>
                  </div>
                )}
                <div className="game-controls">
                  {skills.map(([name], i) => (
                    <button
                      key={name}
                      aria-pressed={skill === i}
                      onClick={() => setSkill(skill === i ? null : i)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {active === 3 && (
              <section className="project-dock" aria-label="Projects">
                <div className="project-copy" key={project.id}>
                  <small>
                    Project {projectIndex + 1} of {projects.length}
                  </small>
                  <h2>{project.title}</h2>
                  <p>{project.summary}</p>
                </div>
                <div className="project-tools">
                  <div className="project-pager">
                    <button
                      aria-label="Previous project"
                      disabled={projectIndex === 0}
                      onClick={() =>
                        window.scrollTo(0, (2 + projectIndex) * innerHeight)
                      }
                    >
                      ←
                    </button>
                    <span>Scroll through projects</span>
                    <button
                      aria-label="Next project"
                      disabled={projectIndex === projects.length - 1}
                      onClick={() =>
                        window.scrollTo(0, (4 + projectIndex) * innerHeight)
                      }
                    >
                      →
                    </button>
                  </div>
                  <div className="game-controls">
                    <button
                      aria-label="Previous screenshot"
                      onClick={() => step(-1)}
                    >
                      ‹
                    </button>
                    <button
                      aria-label={
                        playing ? "Pause slideshow" : "Play slideshow"
                      }
                      onClick={() => setPlaying(!playing)}
                    >
                      {playing ? "Pause" : "Play"}
                    </button>
                    <button
                      aria-label="Next screenshot"
                      onClick={() => step(1)}
                    >
                      ›
                    </button>
                    <button onClick={() => go("projects/" + project.id)}>
                      Expand image ↗
                    </button>
                  </div>
                </div>
              </section>
            )}
            {active === 4 && (
              <div className="terminal-controls">
                {record && (
                  <div className="record">
                    <Resume />
                  </div>
                )}
                <div className="game-controls">
                  {roles.map((r, i) => (
                    <button
                      key={r.company}
                      aria-pressed={role === i}
                      onClick={() => setRole(i)}
                    >
                      {r.company}
                    </button>
                  ))}
                  <button onClick={() => setRecord(!record)}>
                    {record ? "Close" : "Read record ↗"}
                  </button>
                </div>
              </div>
            )}
            {active === 5 && (
              <div className="terminal-controls">
                <span className="mail-status" role="status">
                  {mail}
                </span>
                <div className="game-controls">
                  <button onClick={copyEmail}>Copy email</button>
                  <a href={"mailto:" + profile.email}>Write email ↗</a>
                  <a href={profile.github}>GitHub ↗</a>
                  <a href={profile.linkedin}>LinkedIn ↗</a>
                  <CV />
                </div>
              </div>
            )}
            <div className="hud-bottom">
              <div className="position">
                <i /> {String(active + 1).padStart(2, "0")} / 06{" "}
                <span>· {chapters[active][2]}</span>
              </div>
              <div className="travel">
                <a
                  href={"#" + chapters[Math.max(0, active - 1)][0]}
                  aria-label="Previous chapter"
                >
                  ◂
                </a>
                <span>Scroll to explore</span>
                <a
                  href={"#" + chapters[Math.min(5, active + 1)][0]}
                  aria-label="Next chapter"
                >
                  ▸
                </a>
              </div>
            </div>
          </div>
        </main>
      )}
      {expanded && (
        <Gallery
          project={project}
          slide={slide}
          step={step}
          playing={playing}
          toggle={() => setPlaying(!playing)}
          close={() => {
            if (history.state?.projectLink) history.back();
            else {
              history.replaceState(null, "", "#projects");
              setExpanded(false);
            }
          }}
        />
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
