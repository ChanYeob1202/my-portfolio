export default function Hero() {
  return (
    <>
      <section className="hero">
        <div>
          <small>
            <span className="open"></span>Open to work · Los Angeles, CA
          </small>
          <h1>
            Hi, I’m
            <br />
            <em>Michael Kim.</em>
          </h1>
          <p>
            I’m a <strong>full-stack developer</strong> and café manager. I
            build tools for the people I work with, from baristas learning the
            ropes to customers ordering their morning coffee.
          </p>
          <div className="links">
            <a className="cta" href="#portfolio">
              View my work ↓
            </a>
            <a href="#contact">Get in touch ↗</a>
          </div>
        </div>
        <figure>
          <img src="/img/about/6xs.jpg" alt="Michael behind the café counter" />
          <figcaption>Behind the bar in LA</figcaption>
        </figure>
      </section>
      <div className="stats">
        <small>
          RNY Coffee <br />
          Studio ↘
        </small>
        <div>
          <b>4.5K+</b>Site visitors
        </div>
        <div>
          <b>54%</b>Clicked
          <br />
          Order Online
        </div>
        <div>
          <b>+14%</b>Online sales
          <br />
          year over year
        </div>
      </div>
    </>
  );
}
