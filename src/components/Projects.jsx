const projects = [
  {
    title: 'Nexora Logistics',
    status: 'In Development',
    statusClass: 'ongoing',
    description: 'A full-stack logistics management application developed using React, Node.js, Express.js, and PostgreSQL. The project focuses on building a structured application for managing logistics-related operations and data. Currently at the end of development.',
    tech: ['React', 'Node.js', 'Express.js', 'PostgreSQL'],
    github: 'https://github.com/semura135/nexora-logistics-semira-bereka',
  },
  {
    title: 'Gada Transport Demo',
    status: 'Demo',
    statusClass: 'ongoing',
    description: 'A transportation web application demo developed as part of my SkillBridge internship experience. I contributed to building the application and its frontend experience.',
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'i18next'],
    github: 'https://github.com/semura135/gada-transport-demo',
  },
  {
    title: 'HakimLink',
    status: 'Ongoing',
    statusClass: 'ongoing',
    description: 'A collaborative university Data Structures and Algorithms project developed using Python. The project involves implementing fundamental data structures and algorithms in a group setting, with testing and debugging performed collaboratively.',
    tech: ['Python', 'Data Structures', 'Algorithms', 'Testing', 'Git & GitHub'],
  },
]

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <h2 className="text-center">My Projects</h2>
        <p className="text-center">Selected full-stack, web, and university projects.</p>
        <div className="cards">
          {projects.map((project) => (
            <article className="card project-card" key={project.title}>
              <div className="card-body">
                <div className="project-title">
                  <h5>{project.title}</h5>
                  <small className={project.statusClass}>{project.status}</small>
                </div>
                <p>{project.description}</p>
                <div className="tech">
                  {project.tech.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-github">
                    <i className="fab fa-github"></i> GitHub
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
