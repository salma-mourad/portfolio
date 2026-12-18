import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Pipeline from './components/Pipeline'
import Projets from './components/Projets'
import Competences from './components/Competences'
import Parcours from './components/Parcours'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Pipeline />
        <Projets />
        <Competences />
        <Parcours />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
