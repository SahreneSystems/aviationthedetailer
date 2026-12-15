export default function Header() {
  return (
    <header className="header container">
      <a href="#top" aria-label="Aviation EX home">
        <img src="/logo.png" alt="Aviation EX" className="logo" width={240} height={45} />
      </a>
      <nav className="nav" aria-label="Main">
        <a href="#services" className="nav-link hide-sm">Services</a>
        <a href="#process" className="nav-link hide-sm">Process</a>
        <a href="#reviews" className="nav-link hide-sm">Reviews</a>
        <a href="#book" className="btn btn-gold btn-sm">Book</a>
      </nav>
    </header>
  );
}
