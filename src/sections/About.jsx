import './About.css';

function About() {
  return (
    <section className="about section-container" id="about">
      <div className="section-heading">
        <span className="section-label">GET TO KNOW ME</span>
        <h2>A little about <span>me.</span></h2>
      </div>

      <div className="about-content">
        <div className="about-visual">
          <div className="about-visual-grid" />
          <div className="about-card">
            <span className="about-code">&lt;/&gt;</span>
            <span className="about-card-label">SOFTWARE DEVELOPER</span>
            <h3>Curious mind.<br /><span>Practical builder.</span></h3>
            <p>Turning ideas into digital experiences that work.</p>
            <div className="about-card-line"><span /></div>
            <div className="about-card-bottom">
              <span>DESIGN</span>
              <span>DEVELOP</span>
              <span>IMPROVE</span>
            </div>
          </div>
          <span className="about-visual-index">OWEN / 2026</span>
        </div>

        <div className="about-text">
          <span className="about-kicker">BEHIND THE CODE</span>
          <h3>
            Passionate about building
            <span> meaningful digital experiences.</span>
          </h3>

          <p>
            I'm a software engineering student and frontend developer
            focused on building modern, responsive and user-friendly
            web applications.
          </p>

          <p>
            I enjoy transforming ideas and designs into functional
            digital products using HTML, CSS, JavaScript and React.
            I also work with backend technologies and databases,
            giving me a broader understanding of how complete
            applications are designed and built.
          </p>

          <p>
            My goal is to keep learning, solve real-world problems
            through technology and build products that make a
            meaningful difference.
          </p>

          <div className="about-highlights">
            <div>
              <span className="highlight-symbol">01</span>
              <span><strong>Problem solving</strong><small>Building useful solutions</small></span>
            </div>
            <div>
              <span className="highlight-symbol">02</span>
              <span><strong>Continuous growth</strong><small>Learning by building</small></span>
            </div>
          </div>

          <a href="#projects" className="about-link">
            Explore my projects <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
