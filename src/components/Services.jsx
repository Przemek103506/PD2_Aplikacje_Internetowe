import { useState } from 'react';

function Services({ services }) {
  const [activeCategory, setActiveCategory] = useState('Wszystkie');

  const categories = ['Wszystkie', 'Laptopy', 'Komputery PC', 'Dane'];

  const filteredServices =
    activeCategory === 'Wszystkie'
      ? services
      : services.filter((service) => service.category === activeCategory);

  return (
    <section id="uslugi">
      <h2>W czym możemy pomóc?</h2>

      <div className="filtry-kontener">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`filtr-btn ${activeCategory === category ? 'aktywny' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="uslugi-grid">
        {filteredServices.map((service) => (
          <article key={service.id} className="usluga-karta">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;