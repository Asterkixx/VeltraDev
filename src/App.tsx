import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import Stats      from './components/Stats'
import Services   from './components/Services'
import Areas      from './components/Areas'
import Process    from './components/Process'
import Diagnostico from './components/Diagnostico'
import Faq        from './components/Faq'
import Contact    from './components/Contact'
import Footer     from './components/Footer'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-semibold focus:text-bg"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Stats />
        <Services />
        <Areas />
        <Process />
        <Diagnostico />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
