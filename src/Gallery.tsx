import { useEffect, useRef, useState } from "react";
import type { Project } from "./data";
export function Gallery({
  project,
  slide,
  step,
  playing,
  toggle,
  close,
}: {
  project: Project;
  slide: number;
  step: (n: number) => void;
  playing: boolean;
  toggle: () => void;
  close: () => void;
}) {
  const [zoom, setZoom] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!,
      previous = document.activeElement as HTMLElement;
    d.showModal();
    const saved = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = saved;
      previous?.focus({ preventScroll: true });
    };
  }, []);
  const current = project.slides[slide] || project.slides[0];
  return (
    <dialog
      className="gallery"
      ref={ref}
      aria-labelledby="gallery-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          step(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="gallery-inner">
        <div className="gallery-title">
          <div>
            <small>{project.category}</small>
            <h2 id="gallery-title">{project.title}</h2>
          </div>
          <a className="formal-exit" href={"/#work/" + project.id}>
            View in Formal ↗
          </a>
          <button onClick={close} aria-label="Close gallery">
            ✕
          </button>
        </div>
        <div
          className={"gallery-image" + (zoom ? " zoom" : "")}
          tabIndex={zoom ? 0 : undefined}
        >
          <img
            src={current.image}
            alt={project.title + " — " + current.caption}
          />
        </div>
        <div className="gallery-bar">
          <button
            aria-pressed={zoom}
            onClick={() => {
              setZoom(!zoom);
              if (!zoom && playing) toggle();
            }}
          >
            {zoom ? "Fit image" : "Zoom in"}
          </button>
          <span>
            {slide + 1} / {project.slides.length} · {current.caption}
          </span>
          <button onClick={() => step(-1)} aria-label="Previous screenshot">
            ◂
          </button>
          <button onClick={toggle}>{playing ? "Pause" : "Play"}</button>
          <button onClick={() => step(1)} aria-label="Next screenshot">
            ▸
          </button>
        </div>
        <p>{project.summary}</p>
        <p>{project.detail}</p>
        <small>{project.stack}</small>
        <div className="links">
          {project.live && <a href={project.live}>Live project ↗</a>}
          <a href={project.repo}>Source code ↗</a>
        </div>
      </div>
    </dialog>
  );
}
