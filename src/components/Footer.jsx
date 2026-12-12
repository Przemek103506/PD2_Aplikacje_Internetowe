function Footer({ companyName, year }) {
  return (
    <footer>
      <p>&copy; {year} {companyName}. Wszelkie prawa zastrzeżone.</p>
    </footer>
  );
}

export default Footer;