
function Hero() {
  return (
    <section className="kinetik-hero" id="home">

      <div className="hero-top-label">
        <span>INDEPENDENT CREATIVE STUDIO</span>
        <span>CREATIVITY WITHOUT LIMITS</span>
      </div>

      <div className="kinetik-hero-content">
        <p className="kinetik-eyebrow">
          STRATEGY · DESIGN · DEVELOPMENT
        </p>

        <h1>
          We create digital
          <br />
          experiences that
          <br />
          <span>move people.</span>
        </h1>

        <p className="kinetik-description">
          We build thoughtful brands and beautiful digital
          experiences that help ambitious businesses stand out.
        </p>

        <div className="kinetik-buttons">
          <a href="#work" className="kinetik-primary-button">
            Explore our work <span>↗</span>
          </a>

          <a href="#contact" className="kinetik-secondary-button">
            Let's talk
          </a>
        </div>
      </div>

      <div className="kinetik-cloud cloud-one"></div>
      <div className="kinetik-cloud cloud-two"></div>
      <div className="kinetik-cloud cloud-three"></div>

      <div className="kinetik-hero-bottom">
        <span>THINK. CREATE. INSPIRE.</span>
        <a href="#work">SCROLL TO EXPLORE ↓</a>
      </div>

    </section>
  );
}

export default Hero;
