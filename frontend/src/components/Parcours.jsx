const etapes = [
  {
    date: '2025 – 2027',
    type: 'Formation',
    titre: 'Master Ingénierie des systèmes complexes (Data Science, IA et Informatique)',
    lieu: "EILCO, École d'ingénieurs du Littoral-Côte d'Opale, Calais",
    detail:
      'Master orienté data et IA : Big Data et data sciences, apprentissage automatique, intelligence artificielle, analyse de données multidimensionnelles, POO.',
    actuel: true,
  },
  {
    date: 'Juin – août 2025',
    type: 'Expérience',
    titre: 'Développeuse logiciel (stage) — EQUIHOS',
    lieu: 'Casablanca, Maroc · distribution de matériel médical aux hôpitaux',
    detail: 'Application Flask de gestion du matériel médical : base relationnelle, gestion des rôles, rapports PDF.',
    prolongement: {
      titre: 'Prolongement après le stage — projet MedEquip (données fictives)',
      points: [
        'Data Engineering : pipeline ELT incrémental vers un entrepôt PostgreSQL en étoile, contrôles qualité bloquants, journal des lancements.',
        'Data Science : maintenance prédictive (risque de panne à 90 jours), découpage temporel, régression logistique contre gradient boosting.',
        'Data Analysis : KPI ventes, délais et réparations, exportés pour Tableau.',
      ],
    },
    lien: {
      url: 'https://github.com/salma-mourad/medical-equipment-platform',
      texte: 'Voir MedEquip sur GitHub →',
    },
  },
  {
    date: '2022 – 2025',
    type: 'Formation',
    titre: 'Licence Maths-Info, option Bases de données',
    lieu: "Faculté des Sciences Ben M'Sik, Casablanca",
  },
  {
    date: 'Juil. – août 2024',
    type: 'Expérience',
    titre: 'Support informatique et systèmes (stage) — Aramex',
    lieu: 'Casablanca, Maroc',
    detail: 'Intégration des postes au domaine, résolution de problèmes réseau, première manipulation de données sur serveur.',
  },
]

function Parcours() {
  return (
    <section id="parcours" className="section conteneur">
      <h2><span className="numero">03</span>Parcours</h2>
      <ol className="timeline">
        {etapes.map((etape) => (
          <li key={etape.titre}>
            <div className="timeline-gauche">
              <span className={etape.actuel ? 'timeline-date accent' : 'timeline-date'}>{etape.date}</span>
              <span className="timeline-type">{etape.type}</span>
            </div>
            <div className="timeline-contenu">
              <h3>{etape.titre}</h3>
              <p>{etape.lieu}</p>
              {etape.detail && <p className="timeline-detail">{etape.detail}</p>}
              {etape.prolongement && (
                <div className="prolongement">
                  <p className="prolongement-titre">{etape.prolongement.titre}</p>
                  <ul>
                    {etape.prolongement.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}
              {etape.lien && (
                <p className="timeline-lien">
                  <a href={etape.lien.url} target="_blank" rel="noreferrer">{etape.lien.texte}</a>
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Parcours
