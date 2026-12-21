const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Education', 'education'],
  ['Certifications', 'certifications'],
  ['Contact', 'contact'],
]

export default function Navigation() {
  return (
    <nav aria-label="Primary navigation">
      <div className="container nav-content">
        <a className="logo" href="#home" aria-label="Semira Bereka home">SB</a>
        <div className="nav-links">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </div>
      </div>
    </nav>
  )
}
