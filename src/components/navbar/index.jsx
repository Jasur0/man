import "./navbar.scss";

function Navbar() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <a href="#home" className="nav__brand">
          Jasurbek <span>Portfolio</span>
        </a>
        <nav className="nav__menu">
          <a href="#about">Men haqimda</a>
          <a href="#projects">Loyihalar</a>
          <a href="#testimonials">Fikrlar</a>
          <a href="#contact">Bog&apos;lanish</a>
        </nav>
        <a href="#contact-form" className="nav__cta">
          Xabar yuborish
        </a>
      </div>
    </header>
  );
}

export default Navbar;
