import projects from '../data/projects';
import './Projects.css';

function Projects() {
  return (
    <section className="projects section-container" id="projects">
      <div className="section-heading">
        <span className="section-label">MY RECENT WORK</span>
        <h2>Featured <span>Projects</span></h2>
        <p className="projects-intro">
          A selection of projects I've built, exploring ideas
          and turning them into functional digital experiences.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-image">
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  onError={(event) => {
                    event.currentTarget.style.display = 'none';
                  }}
                />
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    minHeight: '220px',
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    padding: '24px',
                    textAlign: 'center',
                    color: '#ffffff',
                    background:
                      'linear-gradient(135deg, #101827, #1e3a5f)',
                  }}
                >
                  <span style={{ fontSize: '32px', fontWeight: '800' }}>
                    DukaFlow
                  </span>
                  <span style={{ fontSize: '12px', letterSpacing: '2px' }}>
                    BUSINESS MANAGEMENT PLATFORM
                  </span>
                </div>
              )}

              <span className="project-number">
                {String(project.id).padStart(2, '0')}
              </span>

              {project.featured && (
                <span className="featured-label">FEATURED</span>
              )}
            </div>

            <div className="project-info">
              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-live-link"
                >
                  Live Project <span>↗</span>
                </a>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-github-link"
                  >
                    Source Code <span>↗</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
