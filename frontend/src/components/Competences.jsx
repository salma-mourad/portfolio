const groupes = [
  {
    titre: 'Data Engineering',
    outils:
      'Python · SQL · PostgreSQL · SQLAlchemy · pipelines ELT incrémentaux · modèle en étoile · contrôles qualité · web scraping · FastAPI · Docker',
    principal: true,
  },
  {
    titre: 'Data Science / IA',
    outils:
      'scikit-learn · TensorFlow / Keras · régression · gradient boosting · CNN · validation croisée · ACP · LLM',
  },
  {
    titre: 'Data Analysis',
    outils: 'Tableau Public · pandas · NumPy · SciPy · Matplotlib · Seaborn · statistiques descriptives · KPI',
  },
  {
    titre: 'Outils et méthodes',
    outils: 'Git · GitHub · PyCharm · Jupyter · Flask · pytest · Pydantic · React · recueil des besoins · restitution des résultats',
  },
]

const langues = ['Arabe : langue maternelle', 'Français : courant', 'Anglais : professionnel']

function Competences() {
  return (
    <section id="competences" className="section conteneur">
      <h2><span className="numero">02</span>Compétences</h2>
      <div className="grille-competences">
        {groupes.map((groupe) => (
          <div key={groupe.titre} className={groupe.principal ? 'competence principal' : 'competence'}>
            <h3>{groupe.titre}</h3>
            <p>{groupe.outils}</p>
          </div>
        ))}
      </div>
      <p className="langues-liste">
        <span className="langues-titre">Langues</span>
        {langues.map((langue) => (
          <span key={langue} className="chip">{langue}</span>
        ))}
      </p>
    </section>
  )
}

export default Competences
