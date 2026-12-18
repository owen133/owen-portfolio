import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-badge">
          <span className="status-dot" />
          Available for freelance projects
        </div>

        <p className="hero-intro">HELLO, I'M OWEN KIPTOOKOECH</p>

        <h1>
          I build websites
          <br />
          and web apps that
          <br />
          <span>grow businesses.</span>
        </h1>

        <p className="hero-description">
          I help businesses turn ideas into professional digital products —
          from responsive business websites and online stores to custom web
          applications. I focus on clean design, practical functionality
          and reliable user experiences.
        </p>

        <div className="hero-actions">
          <a href="#contact" className="primary-btn">
            Start a project <span aria-hidden="true">↗</span>
          </a>

          <a href="#projects" className="secondary-btn">
            View my work
          </a>
        </div>

        <div className="hero-stack">
          <span className="hero-stack-label">TECHNOLOGIES I WORK WITH</span>
          <div className="hero-socials">
            <span>React</span>
            <i />
            <span>JavaScript</span>
            <i />
            <span>Node.js</span>
            <i />
            <span>PostgreSQL</span>
          </div>
        </div>
      </div>

      <div className="hero-visual" aria-label="Developer workspace illustration">
        <div className="visual-glow" />

        <div className="code-window">
          <div className="code-window-top">
            <div className="window-dots">
              <span />
              <span />
              <span />
            </div>
            <span className="window-filename">developer.js</span>
            <span className="window-menu">•••</span>
          </div>

          <div className="code-content">
            <div className="code-line">
              <span className="line-number">01</span>
              <span><b className="code-purple">const</b> developer = {'{'}</span>
            </div>
            <div className="code-line">
              <span className="line-number">02</span>
              <span className="code-indent">name: <b className="code-green">'Owen'</b>,</span>
            </div>
            <div className="code-line">
              <span className="line-number">03</span>
              <span className="code-indent">focus: <b className="code-green">'Web Development'</b>,</span>
            </div>
            <div className="code-line">
              <span className="line-number">04</span>
              <span className="code-indent">stack: [</span>
            </div>
            <div className="code-line">
              <span className="line-number">05</span>
              <span className="code-indent code-more"><b className="code-green">'React'</b>, <b className="code-green">'Node.js'</b>,</span>
            </div>
            <div className="code-line">
              <span className="line-number">06</span>
              <span className="code-indent code-more"><b className="code-green">'PostgreSQL'</b></span>
            </div>
            <div className="code-line">
              <span className="line-number">07</span>
              <span className="code-indent">],</span>
            </div>
            <div className="code-line">
              <span className="line-number">08</span>
              <span className="code-indent">mindset: <b className="code-green">'Always learning'</b></span>
            </div>
            <div className="code-line">
              <span className="line-number">09</span>
              <span>{'}'};</span>
            </div>
            <div className="code-line code-last-line">
              <span className="line-number">10</span>
              <span><b className="code-purple">export default</b> developer;</span>
            </div>
          </div>

          <div className="code-window-footer">
            <span><i /> Building useful solutions</span>
            <span>UTF-8</span>
          </div>
        </div>

        <div className="floating-card floating-card-top">
          <span className="floating-card-icon">✳</span>
          <span>
            <strong>Built with purpose</strong>
            <small>Solutions that matter</small>
          </span>
        </div>

        <div className="floating-card floating-card-bottom">
          <span className="floating-card-icon">&lt;/&gt;</span>
          <span>
            <strong>Full-stack mindset</strong>
            <small>From interface to database</small>
          </span>
        </div>
      </div>

      <div className="hero-bottom-note">
        <span>01 / INTRODUCTION</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  );
}

export default Hero;
