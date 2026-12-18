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
            <h3>
              Curious mind.<br />
              <span>Practical builder.</span>
            </h3>
            <p>
              Turning business ideas into functional digital experiences.
            </p>
            <div className="about-card-line"><span /></div>
            <div className="about-card-bottom">
              <span>PLAN</span>
              <span>BUILD</span>
              <span>IMPROVE</span>
            </div>
          </div>

          <span className="about-visual-index">OWEN / 2026</span>
        </div>

        <div className="about-text">
          <span className="about-kicker">BEHIND THE CODE</span>

          <h3>
            I build digital products
            <span> that solve practical problems.</span>
          </h3>

          <p>
            I'm a software engineering student and web developer
            passionate about creating modern websites and applications
            that help businesses establish their online presence and
            work more efficiently.
          </p>

          <p>
            My strongest area is frontend development using HTML, CSS,
            JavaScript and React. I enjoy turning ideas into responsive,
            intuitive interfaces that work across different devices.
          </p>

          <p>
            I also work with Node.js, Express and databases, allowing
            me to build complete applications that connect the user
            interface with backend services and data.
          </p>

          <p>
            Through projects like NOVA Store and DukaFlow, I've gained
            practical experience building e-commerce and business
            management solutions. I'm continuously improving my skills
            and looking for opportunities to create useful products
            with individuals and businesses.
          </p>

          <div className="about-highlights">
            <div>
              <span className="highlight-symbol">01</span>
              <span>
                <strong>Frontend focused</strong>
                <small>React and modern web interfaces</small>
              </span>
            </div>

            <div>
              <span className="highlight-symbol">02</span>
              <span>
                <strong>Practical experience</strong>
                <small>Real projects and problem solving</small>
              </span>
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
