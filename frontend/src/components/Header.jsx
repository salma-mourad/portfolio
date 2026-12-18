function Header() {
  return (
    <header className="header-fond">
      <div className="header">
        <a href="#accueil" className="logo">Salma Mourad<span className="accent">_</span></a>
        <nav className="nav" aria-label="Navigation principale">
          <a href="#projets">Projets</a>
          <a href="#competences">Compétences</a>
          <a href="#parcours">Parcours</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="/cv-salma-mourad.pdf" target="_blank" rel="noreferrer" className="bouton bouton-principal bouton-petit">Mon CV</a>
      </div>
    </header>
  )
}

export default Header
