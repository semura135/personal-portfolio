const skillGroups = [
  ['Programming Languages', ['JavaScript', 'TypeScript', 'Java', 'Python', 'C++']],
  ['Frontend', ['HTML', 'CSS', 'React', 'Tailwind CSS', 'Bootstrap']],
  ['Backend', ['Node.js', 'Express.js', 'REST APIs']],
  ['Databases & Tools', ['PostgreSQL', 'SQL', 'Git', 'GitHub']],
]

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <h2 className="text-center">My Skills</h2>
        <div className="skills">
          {skillGroups.map(([title, skills]) => (
            <div className="skill-group" key={title}>
              <h5>{title}</h5>
              <div className="tech">
                {skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
