import { useState } from 'react'
import ProjetCard from './ProjetCard'
import projets from '../data/projets'

const filtres = ['Tous', 'Data Engineering', 'Data Science / IA', 'Data Analysis']

function Projets() {
  const [filtreActif, setFiltreActif] = useState('Tous')

  const projetsAffiches =
    filtreActif === 'Tous' ? projets : projets.filter((p) => p.volets.includes(filtreActif))

  return (
    <section id="projets" className="section conteneur">
      <div className="section-entete">
        <h2><span className="numero">01</span>Projets</h2>
        <div className="filtres" role="group" aria-label="Filtrer les projets par volet">
          {filtres.map((filtre) => (
            <button
              key={filtre}
              type="button"
              className={filtre === filtreActif ? 'filtre actif' : 'filtre'}
              aria-pressed={filtre === filtreActif}
              onClick={() => setFiltreActif(filtre)}
            >
              {filtre}
            </button>
          ))}
        </div>
      </div>

      <div className="grille-projets">
        {projetsAffiches.map((projet) => (
          <ProjetCard key={projet.id} projet={projet} />
        ))}
      </div>
    </section>
  )
}

export default Projets
