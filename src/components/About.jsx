export default function About() {
  return (
    <section id="about">
      <div className="container about-content">
        <div className="about-text">
          <h2>About <span>Me</span></h2>
          <p>
            I am a third-year Computer Science student at Addis Ababa University with a growing interest in software engineering and full-stack development. My practical experience comes from university projects and internship opportunities where I collaborate, build applications, and solve programming problems.
          </p>
          <p>
            I enjoy understanding how software works from the user interface through to data and APIs. I am currently taking a Full-Stack Development course and continuously develop my skills by building practical applications and collaborating on projects.
          </p>
          <a href="#skills" className="btn btn-primary-custom">My Skills</a>
        </div>

        <div className="card education-card" id="education">
          <h4><i className="fas fa-graduation-cap"></i> Education</h4>
          <h5>Bachelor of Computer Science</h5>
          <p>Addis Ababa University</p>
          <small>Third-Year Student &middot; 2024 – Present</small>
          <hr />
          <small>Relevant Courses</small>
          <ul>
            <li>Programming with C++</li>
            <li>Object-Oriented Programming with Java</li>
            <li>Advanced Database</li>
            <li>Data Structures and Algorithms</li>
            <li>Networking</li>
            <li>Software Engineering</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
