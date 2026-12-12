function Hero({ title, description, buttonText, buttonLink }) {
  return (
    <section id="witam">
      <div className="witam-tresc">
        <h2>{title}</h2>
        <p>{description}</p>
        <a href={buttonLink} className="btn">{buttonText}</a>
      </div>
    </section>
  );
}

export default Hero;