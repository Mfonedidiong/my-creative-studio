
function Work() {
  const projects = [
    {
      title: "Creative Brand Identity",
      category: "BRANDING / DIGITAL DESIGN",
      image:
        "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=900",
      alt: "Creative brand identity design",
    },
    {
      title: "Modern Website Design",
      category: "WEB DESIGN / DEVELOPMENT",
      image:
        "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=900",
      alt: "Modern website design",
    },
    {
      title: "Creative Digital Artwork",
      category: "GRAPHIC DESIGN / ART DIRECTION",
      image:
        "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=900",
      alt: "Abstract creative artwork",
    },
  ];

  return (
    <section className="work" id="work">
      <p className="work-tag">SELECTED PROJECTS</p>

      <h2>OUR RECENT WORK</h2>

      <p className="work-description">
        A collection of creative projects,
        thoughtful designs and digital experiences.
      </p>

      <div className="work-container">
        {projects.map((project, index) => (
          <div className="work-card" key={index}>
            <div className="work-image">
              <img src={project.image} alt={project.alt} />
            </div>

            <h3>{project.title}</h3>

            <p className="work-category">
              {project.category}
            </p>

            <a href="#contact" className="project-link">
              Discuss a similar project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Work;
