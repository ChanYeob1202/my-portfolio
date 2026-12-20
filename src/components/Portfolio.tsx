import { useRef, useState } from "react";
import {
  portfolioProjects,
  type PortfolioProject,
} from "../data/portfolioProjects";

export default function Portfolio() {
  return (
    <section id="portfolio">
      <div className="split">
        <h2>
          Selected <em>work</em>
        </h2>
        <small>01 — {String(portfolioProjects.length).padStart(2, "0")}</small>
      </div>
      {portfolioProjects.map(
        ({
          title,
          image,
          images,
          description,
          tech,
          demo,
          github,
          caseStudy,
          note,
          metricsSource,
          next,
        }) => (
          <article key={title}>
            {images?.length ? (
              <Gallery title={title} images={images} />
            ) : (
              image && (
                <div className="preview">
                  <img loading="lazy" src={image} alt={title + " screenshot"} />
                </div>
              )
            )}
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
              <small>{tech.slice(0, 4).join(" · ")}</small>
              <div className="links">
                {demo && (
                  <a href={demo} target="_blank" rel="noopener noreferrer">
                    {metricsSource ? "Live site" : "Live demo"} ↗
                  </a>
                )}
                {github && (
                  <a href={github} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                )}
              </div>
              {caseStudy && (
                <details>
                  <summary>Read case study</summary>
                  {note && <p className="note">{note}</p>}
                  <h4>Why I built it</h4>
                  <p>{caseStudy.why}</p>
                  <h4>The problem</h4>
                  <p>{caseStudy.problem}</p>
                  <h4>What I built</h4>
                  <ul>
                    {caseStudy.solution.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <h4>Results</h4>
                  {caseStudy.result.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                  {metricsSource && <small>{metricsSource}</small>}
                  {next && (
                    <>
                      <h4>What’s next</h4>
                      {next.map((item) => (
                        <p key={item}>{item}</p>
                      ))}
                    </>
                  )}
                </details>
              )}
            </div>
          </article>
        ),
      )}
    </section>
  );
}

function Gallery({
  title,
  images,
}: {
  title: string;
  images: NonNullable<PortfolioProject["images"]>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const current = images[index];
  function step(direction: number) {
    setIndex((i) => (i + direction + images.length) % images.length);
  }
  return (
    <div className="preview gallery">
      <button
        className="gallery-open"
        onClick={() => dialog.current?.showModal()}
        aria-label={`Enlarge ${title} screenshots`}
      >
        <img loading="lazy" src={images[0].src} alt={images[0].alt} />
        <span>View {images.length} screenshots ↗</span>
      </button>
      <dialog
        ref={dialog}
        aria-label={title + " screenshots"}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="gallery-bar">
          <strong>{title}</strong>
          <button onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        <img loading="lazy" src={current.src} alt={current.alt} />
        <div className="gallery-bar">
          <button aria-label="Previous screenshot" onClick={() => step(-1)}>
            ←
          </button>
          <span aria-live="polite">
            {index + 1} / {images.length} · {current.label}
          </span>
          <button aria-label="Next screenshot" onClick={() => step(1)}>
            →
          </button>
        </div>
      </dialog>
    </div>
  );
}
