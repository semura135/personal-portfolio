export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <h2 className="text-center">Experience</h2>
        <div className="cards experience-cards">
          <article className="card experience-card">
            <div className="card-body">
              <small className="experience-org">SkillBridge</small>
              <h5>Full-Stack Developer Intern</h5>
              <h6>Gada Transport Demo</h6>
              <p>Worked on the development of Gada Transport Demo, a transportation-focused web application. Contributed to building the application and implementing its frontend experience.</p>
              <div className="tech"><span>React</span><span>Node.js</span><span>Express.js</span><span>PostgreSQL</span></div>
            </div>
          </article>
          <article className="card experience-card">
            <div className="card-body">
              <small className="experience-org">Nexora</small>
              <h5>Full-Stack Developer Intern</h5>
              <h6>Nexora Logistics</h6>
              <p>Contributed to the development of a logistics management application using modern full-stack technologies, working with frontend development, backend APIs, and PostgreSQL.</p>
              <div className="tech"><span>React</span><span>Node.js</span><span>Express.js</span><span>PostgreSQL</span></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
