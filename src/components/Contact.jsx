export default function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <h2 className="text-center">Let's <span>Connect</span></h2>
        <div className="contact-card">
          <div className="contact-grid">
            <div className="contact-item">
              <i className="fas fa-envelope"></i>
              <small>Email</small>
              <a href="mailto:www.semirabereka135@gmail.com">www.semirabereka135@gmail.com</a>
            </div>
            <div className="contact-item">
              <i className="fas fa-location-dot"></i>
              <small>Location</small>
              <p>Addis Ababa, Ethiopia</p>
            </div>
          </div>
          <hr />
          <div className="social-links">
            <a href="https://github.com/semura135" target="_blank" rel="noopener noreferrer" aria-label="Visit Semira's GitHub profile"><i className="fab fa-github"></i></a>
            <a href="https://www.linkedin.com/in/semura135/" target="_blank" rel="noopener noreferrer" aria-label="Visit Semira's LinkedIn profile"><i className="fab fa-linkedin"></i></a>
            <a href="https://t.me/SBBS_123" target="_blank" rel="noopener noreferrer" aria-label="Contact Semira on Telegram"><i className="fab fa-telegram"></i></a>
          </div>
        </div>
        <footer>
          <p>&copy; 2026 Semira Bereka</p>
          <a href="#home">Back to top &uarr;</a>
        </footer>
      </div>
    </section>
  )
}

