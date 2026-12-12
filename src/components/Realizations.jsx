import { useState } from 'react';

function Realizations({ items }) {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section id="realizacje">
      <h2>Ostatnie realizacje</h2>
      <div className="uslugi-grid">
        {items.map((item) => (
          <article
            key={item.id}
            className="usluga-karta realizacja-klik"
            onClick={() => setSelectedItem(item)}
          >
            <h3>{item.shortTitle}</h3>
            <p className="kliknij-info">Kliknij, aby zobaczyć szczegóły</p>
          </article>
        ))}
      </div>

      {selectedItem && (
        <div
          id="modal-realizacja"
          className="aktywny"
          onClick={(e) => {
            if (e.target.id === 'modal-realizacja') setSelectedItem(null);
          }}
        >
          <div className="modal-zawartosc">
            <span
              className="modal-zamknij-btn"
              onClick={() => setSelectedItem(null)}
            >
              &times;
            </span>
            <h3>{selectedItem.fullTitle}</h3>
            <img
              className="modal-img"
              src={selectedItem.image}
              alt={selectedItem.fullTitle}
            />
            <p>{selectedItem.description}</p>
            <p>
              <strong>Czas realizacji:</strong> {selectedItem.duration}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default Realizations;