import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Summary from './components/Summary'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import useLenis from './hooks/useLenis'

export default function App() {
  useLenis()
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Summary />
        <Experience />
        <Skills />
        <Education />
        <Contact />
        <Footer />
      </main>
    </>
  )
}