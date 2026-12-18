function Hero() {
  return (
    <section id="accueil" className="hero conteneur">
      <div className="hero-texte">
        <p className="badge">● Stage de fin d'études · 6 mois · dès février 2027</p>
        <p className="hero-sur-titre">Data / IA</p>
        <h1>
          Je transforme les données brutes en <span className="accent">décisions</span>.
        </h1>
        <p className="hero-description">
          Étudiante en Master 2 Ingénierie des systèmes complexes à l'EILCO, un master orienté
          data science, machine learning et modélisation. Je travaille sur toute la chaîne :
          pipelines de données fiables, modèles de machine learning, puis analyses et tableaux de bord.
        </p>
        <div className="hero-boutons">
          <a href="#projets" className="bouton bouton-principal">Voir mes projets</a>
          <a href="/cv-salma-mourad.pdf" target="_blank" rel="noreferrer" className="bouton bouton-secondaire">Télécharger mon CV</a>
        </div>
      </div>

      <div className="hero-photo">
        <img src="/salma-mourad.jpg" alt="Portrait de Salma Mourad" width="640" height="800" />
      </div>
    </section>
  )
}

export default Hero
