
import './Skills.css';

const skillGroups = [
  {
    title: 'Frontend Development',
    description: 'Building responsive and interactive user interfaces.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Responsive Design'],
  },
  {
    title: 'Backend & Databases',
    description: 'Understanding application logic and data management.',
    skills: ['PHP', 'Node.js', 'MySQL', 'MongoDB', 'PostgreSQL'],
  },
  {
    title: 'Tools & Workflow',
    description: 'Tools I use to build, manage and deploy projects.',
    skills: ['Git', 'GitHub', 'VS Code', 'Vite', 'REST APIs'],
  },
];

function Skills() {
  return (
    <section className="skills section-container" id="skills">
      <div className="section-heading">
        <span className="section-label">WHAT I WORK WITH</span>
        <h2>Technical <span>Skills</span></h2>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.title}>
            <div className="skill-icon">&lt;/&gt;</div>

            <h3>{group.title}</h3>

            <p>{group.description}</p>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
