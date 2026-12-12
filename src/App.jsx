import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Realizations from './components/Realizations';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Faq from './components/Faq';

const SERVICES_DATA = [
  {
    id: 1,
    category: 'Laptopy',
    title: 'Naprawa laptopów',
    description: 'Wymiana matryc, baterii, klawiatur, naprawa płyt głównych i czyszczenie po zalaniu.',
  },
  {
    id: 2,
    category: 'Komputery PC',
    title: 'Składanie komputerów PC',
    description: 'Dobór podzespołów i profesjonalny montaż zestawów biurowych oraz gamingowych.',
  },
  {
    id: 3,
    category: 'Dane',
    title: 'Odzyskiwanie danych',
    description: 'Przywracanie skasowanych plików i odzyskiwanie danych z uszkodzonych dysków.',
  },
  {
    id: 4,
    category: 'Laptopy',
    title: 'Czyszczenie układu chłodzenia',
    description: 'Konserwacja chłodzenia i wymiana pasty termoprzewodzącej na termopady PTM7950.',
  },
  {
    id: 5,
    category: 'Komputery PC',
    title: 'Modernizacja i diagnostyka',
    description: 'Testy obciążeniowe podzespołów, aktualizacja BIOS oraz rozbudowa pamięci RAM i dysków NVMe.',
  },
  {
    id: 6,
    category: 'Dane',
    title: 'Kopie zapasowe i RAID',
    description: 'Konfiguracja serwerów NAS oraz automatycznych systemów kopii zapasowych dla firm.',
  },
];

const REALIZATIONS_DATA = [
  {
    id: 1,
    shortTitle: 'Modernizacja PC',
    fullTitle: 'Modernizacja stacji roboczej PC',
    description:
      'Wymiana procesora na nowszą generację (i7-13700K), montaż chłodzenia powietrznego oraz dołożenie 32GB RAM DDR5 dla lokalnego studia graficznego.',
    duration: '1 dzień',
    image: `${import.meta.env.BASE_URL}img/modernizacja.jpg`,
  },
  {
    id: 2,
    shortTitle: 'Zalany MacBook',
    fullTitle: 'Zalany MacBook Pro 14',
    description:
      'Kompleksowe czyszczenie w myjce ultradźwiękowej, naprawa ścieżek zasilania na płycie głównej (mikrolutowanie) oraz wymiana uszkodzonej klawiatury po zalaniu wodą.',
    duration: '4 dni',
    image: `${import.meta.env.BASE_URL}img/zalanymacbook.jpg`,
  },
  {
    id: 3,
    shortTitle: 'Odzyskiwanie danych',
    fullTitle: 'Odzysk Danych z macierzy RAID',
    description:
      'Bezpieczne odzyskanie ponad 2TB danych księgowych z uszkodzonej macierzy RAID 1 w serwerze biurowym (awaria dwóch dysków HDD jednocześnie).',
    duration: '7 dni',
    image: `${import.meta.env.BASE_URL}img/odzyskiwanie.jpg`,
  },
];

const CONTACT_INFO = {
  street: 'ul. Serwisowa 1',
  city: '21-100 Lubartów',
  phoneRaw: '+48123456789',
  phoneDisplay: '+48 123 456 789',
  hoursWeekdays: '08:00 - 16:00',
  hoursSaturday: '08:00 - 12:00',
};

const FAQ_DATA = [
  {
    id: 1,
    question: 'Ile kosztuje wstępna diagnoza usterki?',
    answer:
      'Podstawowa diagnoza sprzętu jest całkowicie bezpłatna, jeśli zdecydujesz się na naprawę w naszym serwisie. W przypadku rezygnacji po wycenie koszt diagnozy wynosi 50 zł.',
  },
  {
    id: 2,
    question: 'Czy moje dane na dysku są bezpieczne podczas naprawy?',
    answer:
      'Tak. Nie ingerujemy w prywatne pliki klienta, chyba że usługa dotyczy bezpośrednio odzyskiwania danych lub reinstalacji systemu — wtedy przed rozpoczęciem prac wykonujemy pełną kopię zapasową.',
  },
  {
    id: 3,
    question: 'Jaką gwarancję otrzymam na wykonaną usługę?',
    answer:
      'Na każdą naprawę oraz zamontowane nowe podzespoły udzielamy pisemnej gwarancji serwisowej na okres od 12 do 24 miesięcy.',
  },
  {
    id: 4,
    question: 'Jak szybko realizujecie standardowe naprawy?',
    answer:
      'Większość usterek (czyszczenie układu chłodzenia, wymiana dysku, instalacja systemu) realizujemy w ciągu 24–48 godzin. W przypadku konieczności sprowadzenia nietypowych części czas ten wynosi zwykle 3–5 dni roboczych.',
  },
];

function App() {
  const [darkTheme, setDarkTheme] = useState(
    () => localStorage.getItem('motyw') === 'ciemny'
  );

  useEffect(() => {
    if (darkTheme) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('motyw', 'ciemny');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('motyw', 'jasny');
    }
  }, [darkTheme]);

  return (
    <>
      <Header
        darkTheme={darkTheme}
        onToggleTheme={() => setDarkTheme((prev) => !prev)}
      />

      <main>
        <Hero
          title="Szybka i profesjonalna naprawa sprzętu"
          description="Twój komputer znowu działa wolno? A może nie chce się włączyć? Nie martw się, zajmiemy się każdą usterką."
          buttonText="Zgłoś usterkę"
          buttonLink="#kontakt"
        />

        <Services services={SERVICES_DATA} />

        <Realizations items={REALIZATIONS_DATA} />

        <Faq items={FAQ_DATA} />

        <Contact addressInfo={CONTACT_INFO} />
      </main>

      <Footer companyName="Serwis Komputerowy" year={2026} />
    </>
  );
}

export default App;