import './Skills.css';

const skillGroups = [
  {
    number: '01',
    icon: '</>',
    title: 'Frontend Development',
    description: 'Creating responsive, accessible and interactive interfaces that feel intuitive to use.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Responsive Design'],
  },
  {
    number: '02',
    icon: '{ }',
    title: 'Backend & Databases',
    description: 'Building application logic, APIs and reliable data-driven application features.',
    skills: ['Node.js', 'Express', 'PHP', 'PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    number: '03',
    icon: '⌘',
    title: 'Tools & Workflow',
    description: 'Using modern development tools to collaborate, test and deliver working products.',
    skills: ['Git', 'GitHub', 'VS Code', 'Vite', 'REST APIs', 'Prisma'],
  },
];

function Skills() {
  return (
    <section className="skills section-container" id="skills">
      <div className="section-heading">
        <span className="section-label">MY TOOLKIT</span>
        <h2>Skills & <span>technologies.</span></h2>
        <p className="skills-intro">
          The technologies and tools I use to turn ideas into
          functional, maintainable digital products.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.title}>
            <div className="skill-card-top">
              <span className="skill-icon">{group.icon}</span>
              <span className="skill-number">{group.number}</span>
            </div>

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
