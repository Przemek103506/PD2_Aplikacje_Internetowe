import { useState } from 'react';

function Contact({ addressInfo }) {
  const [formData, setFormData] = useState({
    imie: '',
    nazwisko: '',
    email: '',
    wiadomosc: '',
  });
  const [errors, setErrors] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = [];

    if (formData.imie.trim() === '') {
      validationErrors.push("Pole 'Imię' nie może być puste.");
    }
    if (formData.nazwisko.trim() === '') {
      validationErrors.push("Pole 'Nazwisko' nie może być puste.");
    }
    if (
      formData.email.trim() === '' ||
      !formData.email.includes('@') ||
      !formData.email.includes('.')
    ) {
      validationErrors.push('Podaj poprawny adres e-mail (musi zawierać @ i kropkę).');
    }
    if (formData.wiadomosc.trim().length < 10) {
      validationErrors.push('Opis usterki musi mieć co najmniej 10 znaków.');
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
    } else {
      setErrors([]);
      setSubmitted(true);
      setFormData({ imie: '', nazwisko: '', email: '', wiadomosc: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <section id="kontakt">
      <h2>Zgłoś usterkę / Kontakt</h2>
      <p style={{ textAlign: 'center', marginBottom: '2rem' }}>
        Opisz swój problem, a my odezwiemy się z wyceną naprawy, lub odwiedź nas osobiście.
      </p>

      <div className="kontakt-pojemnik">
        <div className="dane-adresowe">
          <h3>Gdzie nas znaleźć?</h3>
          <p><strong>📍 Adres:</strong></p>
          <p>
            {addressInfo.street}<br />
            {addressInfo.city}
          </p>

          <p className="odstep-gora"><strong>📞 Telefon:</strong></p>
          <p><a href={`tel:${addressInfo.phoneRaw}`}>{addressInfo.phoneDisplay}</a></p>

          <p className="odstep-gora"><strong>🕒 Godziny otwarcia:</strong></p>
          <p>
            Pn - Pt: {addressInfo.hoursWeekdays}<br />
            Sobota: {addressInfo.hoursSaturday}<br />
            Niedziela: Zamknięte
          </p>
        </div>

        <form id="formularz-kontaktowy" onSubmit={handleSubmit} noValidate>
          <div className="form-grupa">
            <label htmlFor="imie">Imię:</label>
            <input
              type="text"
              id="imie"
              name="imie"
              placeholder="Wpisz swoje imię"
              value={formData.imie}
              onChange={handleChange}
            />
          </div>

          <div className="form-grupa">
            <label htmlFor="nazwisko">Nazwisko:</label>
            <input
              type="text"
              id="nazwisko"
              name="nazwisko"
              placeholder="Wpisz swoje nazwisko"
              value={formData.nazwisko}
              onChange={handleChange}
            />
          </div>

          <div className="form-grupa">
            <label htmlFor="email">Adres e-mail:</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="twoj@email.pl"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-grupa">
            <label htmlFor="wiadomosc">Opis usterki:</label>
            <textarea
              id="wiadomosc"
              name="wiadomosc"
              rows="5"
              placeholder="Opisz dokładnie, co się dzieje z urządzeniem..."
              value={formData.wiadomosc}
              onChange={handleChange}
            />
          </div>

          {errors.length > 0 && (
            <div id="komunikaty-bledow">
              {errors.map((err, idx) => (
                <div key={idx}>{err}</div>
              ))}
            </div>
          )}

          {submitted && (
            <div id="komunikaty-bledow" style={{ color: 'green' }}>
              Zgłoszenie wysłane poprawnie! Odezwiemy się wkrótce.
            </div>
          )}

          <button type="submit" className="btn">Wyślij zgłoszenie</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;