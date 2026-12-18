function ProjetCard({ projet }) {
  return (
    <article className="carte">
      <p className="carte-contexte">{projet.contexte}</p>
      <h3>{projet.titre}</h3>
      <p className="volets">
        {projet.volets.map((volet) => (
          <span key={volet} className="volet">{volet}</span>
        ))}
      </p>
      <p className="carte-description">{projet.resume}</p>
      <ul className="carte-points">
        {projet.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <p className="carte-resultat">
        <span className="carte-resultat-titre">Résultat</span>
        {projet.resultat}
      </p>
      <p className="stack">
        {projet.stack.map((outil) => (
          <span key={outil} className="chip">{outil}</span>
        ))}
      </p>
      <p className="carte-liens">
        {projet.github && (
          <a href={projet.github} target="_blank" rel="noreferrer">Code sur GitHub →</a>
        )}
        {projet.tableau && (
          <a href={projet.tableau} target="_blank" rel="noreferrer">Dashboard Tableau →</a>
        )}
      </p>
    </article>
  )
}

export default ProjetCard
