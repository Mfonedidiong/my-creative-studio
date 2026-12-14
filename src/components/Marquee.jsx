
function Marquee() {
  const images = [
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500",
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=500",
    "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=500",
  ];

  return (
    <div className="marquee">
      <div className="marquee-track">
        {[...images, ...images].map((image, index) => (
          <div className={`marquee-item style-${index % 4}`} key={index}>
            <img src={image} alt="Creative design" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
