
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <a href="#home" className="footer-logo">
          OWEN<span>.</span>
        </a>

        <div className="footer-socials">
          <a
            href="https://github.com/owen133"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/owen-kiptookoech-2b3224356/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>

        <p>Designed and built with care.</p>

        <span className="footer-copyright">
          © {new Date().getFullYear()} Owen. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

export default Footer;
