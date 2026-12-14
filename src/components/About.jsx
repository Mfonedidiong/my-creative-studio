
function About() {
  return (
    <section className="about" id="about">

      <div className="about-header">
        <p className="about-tag">WHO WE ARE — 01</p>

        <h2>
          WE TURN IDEAS
          <br />
          INTO <span>IMPACT.</span>
        </h2>
      </div>

      <div className="about-content">

        <div className="about-left">
          <p>
            My Creative Studio is an independent
            creative studio focused on building
            meaningful brands and digital experiences.
          </p>
        </div>

        <div className="about-right">
          <p>
            We combine creativity, strategy and
            technology to help businesses connect
            with their audiences and stand out
            in a digital world.
          </p>

          <a href="#contact" className="about-link">
            LET'S WORK TOGETHER →
          </a>
        </div>

      </div>

      <div className="about-stats">

        <div className="stat">
          <h3>01</h3>
          <p>CREATIVE THINKING</p>
        </div>

        <div className="stat">
          <h3>02</h3>
          <p>STRATEGIC DESIGN</p>
        </div>

        <div className="stat">
          <h3>03</h3>
          <p>DIGITAL EXPERIENCES</p>
        </div>

      </div>

    </section>
  );
}

export default About;
