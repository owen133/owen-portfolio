import './Skills.css';

const skillGroups = [
  {
    number: '01',
    icon: '</>',
    title: 'Frontend Development',
    description:
      'My primary focus: building responsive, accessible and interactive websites and applications with clean user interfaces.',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React',
      'Responsive Design',
    ],
  },
  {
    number: '02',
    icon: '{ }',
    title: 'Backend Development',
    description:
      'Creating application logic, REST APIs, authentication flows and server-side functionality for complete web applications.',
    skills: [
      'Node.js',
      'Express',
      'PHP',
      'REST APIs',
    ],
  },
  {
    number: '03',
    icon: '⌘',
    title: 'Databases & Tools',
    description:
      'Working with databases and modern development tools to build, manage and maintain functional digital products.',
    skills: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Prisma',
      'Git',
      'GitHub',
      'Vite',
      'VS Code',
    ],
  },
];

function Skills() {
  return (
    <section className="skills section-container" id="skills">
      <div className="section-heading">
        <span className="section-label">MY TOOLKIT</span>
        <h2>Skills & <span>technologies.</span></h2>
        <p className="skills-intro">
          My core development skills and the technologies I use
          to transform ideas into functional web applications.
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

      <div className="skills-bottom-note">
        <span className="status-dot" />
        Always learning. Always building.
      </div>
    </section>
  );
}

export default Skills;
