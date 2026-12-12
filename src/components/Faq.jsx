import { useState } from 'react';

function Faq({ items }) {
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId((prevId) => (prevId === id ? null : id));
  };

  return (
    <section id="faq">
      <h2>Najczęstsze pytania</h2>
      <div className="faq-lista">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`faq-element ${isOpen ? 'otwarty' : ''}`}
            >
              <button
                type="button"
                className="faq-pytanie"
                onClick={() => toggleItem(item.id)}
                aria-expanded={isOpen}
              >
                <span>{item.question}</span>
                <span className="faq-ikona">{isOpen ? '−' : '+'}</span>
              </button>

              {isOpen && (
                <div className="faq-odpowiedz">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Faq;