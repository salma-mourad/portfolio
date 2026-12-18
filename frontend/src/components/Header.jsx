import { useState } from 'react'

const liens = [
  { href: '#projets', texte: 'Projets' },
  { href: '#competences', texte: 'Compétences' },
  { href: '#parcours', texte: 'Parcours' },
  { href: '#contact', texte: 'Contact' },
]

function Header() {
  const [menuOuvert, setMenuOuvert] = useState(false)
  const fermer = () => setMenuOuvert(false)

  return (
    <header className="header-fond">
      <div className="header">
        <a href="#accueil" className="logo" onClick={fermer}>Salma Mourad<span className="accent">_</span></a>

        <button
          type="button"
          className="burger"
          aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOuvert}
          aria-controls="menu-principal"
          onClick={() => setMenuOuvert(!menuOuvert)}
        >
          <span className={menuOuvert ? 'burger-icone ouvert' : 'burger-icone'} aria-hidden="true"></span>
        </button>

        <div id="menu-principal" className={menuOuvert ? 'menu ouvert' : 'menu'}>
          <nav className="nav" aria-label="Navigation principale">
            {liens.map((lien) => (
              <a key={lien.href} href={lien.href} onClick={fermer}>{lien.texte}</a>
            ))}
          </nav>
          <a href="/cv-salma-mourad.pdf" target="_blank" rel="noreferrer" className="bouton bouton-principal bouton-petit" onClick={fermer}>Mon CV</a>
        </div>
      </div>
      {menuOuvert && <div className="menu-fond" onClick={fermer} aria-hidden="true"></div>}
    </header>
  )
}

export default Header
