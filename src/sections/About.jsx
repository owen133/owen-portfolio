
import './About.css';

function About() {
  return (
    <section className="about section-container" id="about">
      <div className="section-heading">
        <span className="section-label">GET TO KNOW ME</span>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-content">
        <div className="about-visual">
          <div className="about-card">
            <span className="about-code">&lt;/&gt;</span>
            <h3>Developer</h3>
            <p>Turning ideas into digital experiences.</p>
          </div>
        </div>

        <div className="about-text">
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
            I also have experience working with backend technologies
            and databases, which helps me understand how complete
            applications work.
          </p>

          <p>
            My goal is to keep learning, solve real-world problems
            through technology and build products that make a
            difference.
          </p>

          <a href="#projects" className="about-link">
            Explore my projects <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
