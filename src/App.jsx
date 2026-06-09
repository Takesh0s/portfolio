import Cursor   from './components/Cursor.jsx'
import Nav      from './components/Nav.jsx'
import Hero     from './components/Hero.jsx'
import About    from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Contact  from './components/Contact.jsx'
import Footer   from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
