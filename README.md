# Aplikacje internetowe - praca domowa 2

Przedstawiam responsywną aplikację internetową, która pełni rolę wizytówki **Serwisu Komputerowego**. Powstała ona na bazie statycznej strony z pracy domowej 1 - migracja do architektury komponentowej **React** z wykorzystaniem **Vite** oraz automatycznego wdrażania poprzez **GitHub Actions**. Projekt został rozbudowany o kilka funkcjonalności oraz utrzymany w stylistyce z PD1.

## Architektura i funkcjonalności

Aplikacja została podzielona na **7 niezależnych komponentów React** komunikujących się za pomocą `props` i zarządzających stanem lokalnym poprzez `useState`:

* **`Header`** – responsywna nawigacja z rozwijanym menu mobilnym (`useState`) oraz przełącznikiem motywu jasny/ciemny zapisywanym w `localStorage`.
* **`Hero`** – sekcja powitalna renderowana dynamicznie na podstawie danych przekazanych w `props`.
* **`Services`** – siatka usług z interaktywnym filtrowaniem według kategorii (`Wszystkie`, `Laptopy`, `Komputery PC`, `Dane`) opartym o `useState`.
* **`Realizations`** – prezentacja zrealizowanych zleceń z oknem modalnym (`useState`) wyświetlającym zdjęcie, szczegółowy opis oraz czas naprawy.
* **`Faq`** – interaktywna sekcja najczęstszych pytań i odpowiedzi w formie rozwijanego akordeonu (`useState`).
* **`Contact`** – dane teleadresowe serwisu oraz formularz kontaktowy z kontrolowanymi polami (`useState`) i walidacją poprawności danych.
* **`Footer`** – stopka strony z dynamicznymi danymi przekazywanymi przez `props`.

## Wykorzystane technologie

* **React**, **JSX** – budowa interfejsu w oparciu o komponenty funkcyjne, `props`, `useState` i `useEffect`
* **JavaScript** – logika aplikacji, filtrowanie danych, obsługa zdarzeń i walidacja
* **HTML5**, **CSS3** – semantyczna struktura, CSS Grid, Flexbox, zmienne CSS (`:root`) oraz Media Queries
* **Node.js**, **npm**, **Vite** – środowisko uruchomieniowe oraz bundler aplikacji
* **Git**, **GitHub** – kontrola wersji i hosting repozytorium
* **GitHub Actions** – automatyczny pipeline CI/CD budujący projekt i wdrażający go po każdym `push` na gałąź `main`
* **GitHub Pages** – hosting opublikowanej aplikacji

## Uruchomienie projektu lokalnie

Aby uruchomić aplikację na własnym komputerze, wymagane jest zainstalowane środowisko **Node.js** (wraz z menedżerem pakietów **npm**):

1. Sklonuj repozytorium:
    ```bash
    git clone https://github.com/Przemek103506/PD2_Aplikacje_Internetowe.git
    ```

2. Przejdź do katalogu projektu:
    ```bash
    cd PD2_Aplikacje_Internetowe
    ```

3. Zainstaluj zależności:
    ```bash
    npm install
    ```

4. Uruchom serwer lokalny:
    ```bash
    npm run dev
    ```

5. Otwórz w przeglądarce adres wyświetlony w terminalu.
(domyślnie: **http://localhost:5173/PD2_Aplikacje_Internetowe/** )

## Linki

* **Repozytorium GitHub:** https://github.com/Przemek103506/PD2_Aplikacje_Internetowe
* **Opublikowana strona:** https://przemek103506.github.io/PD2_Aplikacje_Internetowe/#witam