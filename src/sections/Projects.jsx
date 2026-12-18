import projects from '../data/projects';
import './Projects.css';

function Projects() {
  return (
    <section className="projects section-container" id="projects">
      <div className="section-heading">
        <span className="section-label">SELECTED WORK / 2026</span>
        <h2>Things I've <span>built.</span></h2>
        <p className="projects-intro">
          Real-world web applications built to solve practical problems.
          Explore how I turn business ideas into functional digital products.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article
            className={`project-card${project.title === 'DukaFlow' ? ' project-card-dukaflow' : ''}`}
            key={project.id}
          >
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
                <div className="project-placeholder">
                  <div className="placeholder-orbit placeholder-orbit-one" />
                  <div className="placeholder-orbit placeholder-orbit-two" />
                  <div className="placeholder-content">
                    <span className="placeholder-label">BUSINESS OPERATIONS / SAAS</span>
                    <strong>Duka<span>Flow</span></strong>
                    <small>One platform. Better business decisions.</small>
                    <div className="placeholder-modules">
                      <span>SALES</span>
                      <span>INVENTORY</span>
                      <span>REPORTS</span>
                    </div>
                  </div>
                </div>
              )}

              <span className="project-number">
                {String(project.id).padStart(2, '0')}
              </span>

              {project.featured && (
                <span className="featured-label">SELECTED PROJECT</span>
              )}
            </div>

            <div className="project-info">
              <span className="project-category">{project.category}</span>
              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-challenge">
                <span className="project-detail-label">THE CHALLENGE</span>
                <p>{project.problem}</p>
              </div>

              <div className="project-solution">
                <span className="project-detail-label">THE SOLUTION</span>
                <p>{project.solution}</p>
              </div>

              <div className="project-highlights">
                <span className="project-detail-label">KEY FEATURES</span>
                <ul>
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>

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
                  Live project <span aria-hidden="true">↗</span>
                </a>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-github-link"
                  >
                    Source code <span aria-hidden="true">↗</span>
                  </a>
                )}

                {project.caseStudyUrl && (
                  <a href={project.caseStudyUrl} className="project-case-link">
                    Read case study <span aria-hidden="true">→</span>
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
