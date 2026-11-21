
import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <div className="hero-badge">
          <span className="status-dot"></span>
          Available for opportunities
        </div>

        <p className="hero-intro">HELLO, I'M OWEN</p>

        <h1>
          Building digital
          <br />
          experiences that
          <br />
          <span>make an impact.</span>
        </h1>

        <p className="hero-description">
          I'm a frontend developer passionate about creating
          modern, responsive and user-friendly web experiences.
          I turn ideas into functional digital products.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-btn">
            Explore My Work <span>↗</span>
          </a>

          <a href="#contact" className="secondary-btn">
            Get In Touch
          </a>
        </div>

        <div className="hero-socials">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
        </div>

      </div>

      <div className="hero-decoration">
        <div className="glow-circle"></div>
        <div className="hero-orbit orbit-one"></div>
        <div className="hero-orbit orbit-two"></div>

        <div className="hero-symbol">
          {'</>'}
        </div>
      </div>
    </section>
  );
}

export default Hero;
