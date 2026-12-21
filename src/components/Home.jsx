export default function Home() {
  return (
    <section id="home">
      <div className="container home-content">
        <div className="home-text">
          <h1>Hello, I'm <span>Semira Bereka</span></h1>
          <h5>Computer Science Student | Software Developer</h5>
          <p>
            I am a third-year Computer Science student at Addis Ababa University with a strong interest in software development and problem-solving. I enjoy building practical applications, exploring different technologies, and turning ideas into functional solutions.
          </p>
          <div className="buttons">
            <a href="#about" className="btn btn-primary-custom">About Me</a>
            <a href="#projects" className="btn btn-outline-custom">View Projects</a>
            <a href="#contact" className="btn btn-outline-custom">Contact</a>
          </div>
        </div>
        <div className="photo-wrapper">
          <div className="photo-ring">
            <img src="/images/port-photo.jpg" alt="Portrait of Semira Bereka" />
          </div>
        </div>
      </div>
    </section>
  )
}
