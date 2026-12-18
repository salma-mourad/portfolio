function PipelineStep({ nom, outil, important }) {
  return (
    <div className={important ? 'pipeline-step important' : 'pipeline-step'}>
      <span className="pipeline-nom">{nom}</span>
      <span className="pipeline-outil">{outil}</span>
    </div>
  )
}

export default PipelineStep
