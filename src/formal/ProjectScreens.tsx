import { useEffect, useRef, useState } from "react";
import type { Project } from "../data";

type Slide = Project["slides"][number];

function DeviceScreen({ slide, phone }: { slide: Slide; phone: boolean }) {
  return (
    <span className={phone ? "device device-phone" : "device device-laptop"}>
      <span className="device-display">
        <img src={slide.image} alt={slide.caption} />
      </span>
    </span>
  );
}

function ScreenshotDialog({
  project,
  index,
  step,
  close,
}: {
  project: Project;
  index: number;
  step: (direction: number) => void;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const slide = project.slides[index];
  const canBrowse = project.slides.length > 1;

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  useEffect(() => {
    viewport.current?.scrollTo(0, 0);
  }, [index, zoomed]);

  return (
    <dialog
      className="screenshot-dialog"
      data-device={project.id === "yatra" ? "phone" : "laptop"}
      ref={dialog}
      aria-labelledby={project.id + "-viewer"}
      onClose={close}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onKeyDown={(event) => {
        if (!canBrowse || (zoomed && event.target === viewport.current)) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          step(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="screenshot-toolbar">
        <h2 id={project.id + "-viewer"}>{project.title}</h2>
        <button onClick={() => setZoomed(!zoomed)} aria-pressed={zoomed}>
          {zoomed ? "Fit to screen" : "Zoom in"}
        </button>
        <button onClick={() => dialog.current?.close()}>Close</button>
      </div>
      <div
        className={
          zoomed ? "screenshot-viewport is-zoomed" : "screenshot-viewport"
        }
        ref={viewport}
        tabIndex={zoomed ? 0 : undefined}
        aria-label={zoomed ? "Scrollable enlarged screenshot" : undefined}
        role={zoomed ? "region" : undefined}
      >
        {zoomed ? (
          <img src={slide.image} alt={slide.caption} />
        ) : (
          <DeviceScreen slide={slide} phone={project.id === "yatra"} />
        )}
      </div>
      <div className="screenshot-controls">
        {canBrowse && (
          <button onClick={() => step(-1)} aria-label="Previous screenshot">
            ←
          </button>
        )}
        <p aria-live="polite">
          {slide.caption} · {index + 1} / {project.slides.length}
        </p>
        {canBrowse && (
          <button onClick={() => step(1)} aria-label="Next screenshot">
            →
          </button>
        )}
      </div>
    </dialog>
  );
}

export function ProjectScreens({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const [viewing, setViewing] = useState(false);
  const preview = useRef<HTMLButtonElement>(null);
  const slide = project.slides[index];
  const count = project.slides.length;

  function step(direction: number) {
    setIndex((current) => (current + direction + count) % count);
  }

  return (
    <div className="project-screens">
      <button
        className="screenshot-preview"
        ref={preview}
        aria-label={
          "Enlarge " + project.title + " screenshot: " + slide.caption
        }
        aria-haspopup="dialog"
        onClick={() => setViewing(true)}
      >
        <DeviceScreen slide={slide} phone={project.id === "yatra"} />
        <span aria-hidden="true" className="screenshot-enlarge">
          Enlarge ↗
        </span>
      </button>
      <div className="screenshot-controls">
        {count > 1 && (
          <button onClick={() => step(-1)} aria-label="Previous screenshot">
            ←
          </button>
        )}
        <p aria-live="polite">
          {slide.caption} · {index + 1} / {count}
        </p>
        {count > 1 && (
          <button onClick={() => step(1)} aria-label="Next screenshot">
            →
          </button>
        )}
      </div>
      {viewing && (
        <ScreenshotDialog
          project={project}
          index={index}
          step={step}
          close={() => {
            setViewing(false);
            preview.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </div>
  );
}
