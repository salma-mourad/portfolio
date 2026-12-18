import { useState } from 'react'

const EMAIL = 'salma20mourad@gmail.com'

function Contact() {
  const [ouvert, setOuvert] = useState(false)

  // Sans backend pour l'instant : le formulaire prépare un e-mail dans la messagerie du visiteur.
  // Plus tard : envoi vers l'API Node.js (POST /api/messages).
  function handleSubmit(event) {
    event.preventDefault()
    const donnees = new FormData(event.currentTarget)
    const sujet = `Portfolio — message de ${donnees.get('nom')}`
    const corps = `${donnees.get('message')}\n\n${donnees.get('nom')} (${donnees.get('email')})`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`
    setOuvert(true)
  }

  return (
    <section id="contact" className="conteneur section-contact">
      <div className="contact-bloc">
        <div className="contact-texte">
          <h2>Un stage en data ou en IA ?<br /><span className="accent">Parlons-en.</span></h2>
          <p>Basée à Calais, mobile en France et en Europe. Je réponds à chaque message, en français ou en anglais.</p>
          <div className="contact-liens">
            <a href={`mailto:${EMAIL}`}>✉ {EMAIL}</a>
            <a href="https://www.linkedin.com/in/salma20mourad" target="_blank" rel="noreferrer">LinkedIn →</a>
            <a href="https://github.com/salma-mourad" target="_blank" rel="noreferrer">GitHub →</a>
            <a href="https://public.tableau.com/app/profile/salma.mourad" target="_blank" rel="noreferrer">Tableau Public →</a>
          </div>
        </div>

        <form className="formulaire" onSubmit={handleSubmit}>
          <label>Nom<input type="text" name="nom" autoComplete="name" required /></label>
          <label>E-mail<input type="email" name="email" autoComplete="email" required /></label>
          <label>Message<textarea name="message" rows="4" required></textarea></label>
          <button type="submit" className="bouton bouton-principal">Envoyer le message</button>
          {ouvert && (
            <p className="confirmation">Votre messagerie s'ouvre avec le message prêt à envoyer.</p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact
