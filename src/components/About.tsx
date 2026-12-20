export default function About() {
  return (
    <section className="bio" id="about">
      <div>
        <small>About me</small>
        <h2>
          From the café
          <br />
          to <em>code.</em>
        </h2>
        <p>
          I lead a team of 15–20 at RNY Coffee Studio in Koreatown. Some of my
          best project ideas come from watching where people get stuck during a
          busy shift.
        </p>
      </div>
      <div className="receipt">
        <div>
          MICHAEL KIM
          <br />
          <small>LOS ANGELES · CA</small>
        </div>
        <details open>
          <summary>01 WHY I BUILD</summary>
          <p>
            After eight years in coffee, I realized what I enjoyed most was
            solving everyday problems. I started coding to solve my own. When
            friends started using a job tracker I built for myself, something
            clicked. I could build things that help people even when I'm not
            there.
          </p>
        </details>
        <details>
          <summary>02 BEHIND THE COUNTER ⭐</summary>
          <p>
            I manage a café, lead a team of 15–20, and build software. Working
            directly with customers and employees taught me to notice problems
            before writing code.
          </p>
        </details>
        <details>
          <summary>03 HOUSE RULES</summary>
          <p>
            Ask before I build.
            <br />
            Measure the fix.
            <br />
            Show up every day.
          </p>
        </details>
        <details>
          <summary>04 INGREDIENTS</summary>
          <p>React, TypeScript, Next.js, Node.js, Express and PostgreSQL.</p>
        </details>
        <details>
          <summary>05 CURRENTLY BREWING</summary>
          <p>
            Building Landr, a full-stack application that helps job seekers
            organize applications and follow-ups.
          </p>
        </details>
        <div className="barcode"></div>
        <div>THANK YOU FOR VISITING</div>
      </div>
    </section>
  );
}
