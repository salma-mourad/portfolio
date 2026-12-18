import PipelineStep from './PipelineStep'

const etapes = [
  { nom: 'Sources', outil: 'CSV · API · web scraping' },
  { nom: 'Ingestion', outil: 'Python · Pydantic' },
  { nom: 'Transformation & qualité', outil: 'SQL · contrôles bloquants' },
  { nom: 'Entrepôt', outil: 'PostgreSQL · modèle en étoile', important: true },
  { nom: 'Exploitation', outil: 'Tableau · scikit-learn · LLM' },
]

function Pipeline() {
  return (
    <section className="pipeline-bande conteneur" aria-labelledby="pipeline-titre">
      <h2 id="pipeline-titre" className="pipeline-titre">De la donnée brute à la décision : ma chaîne type</h2>
      <ol className="pipeline">
        {etapes.map((etape, index) => (
          <li key={etape.nom} className="pipeline-item">
            {index > 0 && <span className="pipeline-fleche" aria-hidden="true">→</span>}
            <PipelineStep nom={etape.nom} outil={etape.outil} important={etape.important} />
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Pipeline
