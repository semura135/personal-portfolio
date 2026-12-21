const certificates = [
  ['images/freecodecamp.png', 'FreeCodeCamp Responsive Web Design certificate', 'Responsive Web Design', 'FreeCodeCamp certificate covering HTML, CSS, and responsive web design.'],
  ['images/java.png', 'Java certificate', 'Java', 'Certificate documenting Java fundamentals training.'],
  ['images/infnova.png', 'Infnova frontend development certificate', 'Frontend Development', 'Certificate documenting training in HTML, CSS, and JavaScript.'],
]

export default function Certifications() {
  return (
    <section id="certifications">
      <div className="container">
        <h2 className="text-center">Certifications &amp; Training</h2>
        <div className="cards">
          {certificates.map(([image, alt, title, description]) => (
            <div className="card cert-card" key={title}>
              <img src={`/${image}`} alt={alt} />
              <div className="card-body">
                <h5>{title}</h5>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="ongoing-training">
          <i className="fas fa-code"></i>
          <div>
            <h5>Full-Stack Development Course</h5>
            <p>WabiSkills &middot; Currently in progress</p>
          </div>
        </div>
      </div>
    </section>
  )
}
