import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar-wrap">
      <nav className="navbar" aria-label="Main navigation">
        <a href="#home" className="nav-logo" aria-label="Owen home">
          OWEN<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-cta">
          Let's talk <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
