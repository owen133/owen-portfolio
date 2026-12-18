import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <a href="#home" className="footer-logo" aria-label="Back to top">
          OWEN<span>.</span>
        </a>

        <p className="footer-tagline">
          Designed and built with care.
        </p>

        <div className="footer-socials">
          <a
            href="https://github.com/owen133"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <span aria-hidden="true">&nearr;</span>
          </a>

          <a
            href="https://www.linkedin.com/in/owen-kiptookoech-2b3224356/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <span aria-hidden="true">&nearr;</span>
          </a>
        </div>

        <span className="footer-copyright">
          &#169; {new Date().getFullYear()} Owen. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

export default Footer;
