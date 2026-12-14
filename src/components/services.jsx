
function Services() {
  const services = [
    {
      number: "01",
      title: "Brand Identity",
      description:
        "We create unique brand identities that make businesses memorable and help them stand out.",
    },
    {
      number: "02",
      title: "Web Design",
      description:
        "We design beautiful, responsive websites that connect brands with people.",
    },
    {
      number: "03",
      title: "Digital Strategy",
      description:
        "We develop thoughtful digital strategies that help businesses grow and reach their goals.",
    },
  ];

  return (
    <section className="services" id="services">

      <p className="services-tag">WHAT WE DO — 02</p>

      <div className="services-heading">
        <h2>
          CREATIVE SOLUTIONS
          <br />
          <span>THAT MOVE YOU FORWARD.</span>
        </h2>

        <p>
          We bring strategy, creativity and technology
          together to build meaningful digital experiences.
        </p>
      </div>

      <div className="service-container">

        {services.map((service) => (
          <div className="service-card" key={service.number}>

            <div className="service-top">
              <span className="service-number">
                {service.number}
              </span>

              <span className="service-arrow">↗</span>
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <div className="service-line"></div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Services;
