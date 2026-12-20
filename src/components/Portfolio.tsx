import { portfolioProjects } from "../data/portfolioProjects";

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
            {image && (
              <div className="preview">
                <img loading="lazy" src={image} alt={title + " screenshot"} />
              </div>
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
