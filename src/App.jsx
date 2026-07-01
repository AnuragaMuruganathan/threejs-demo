import { useState, lazy, Suspense } from 'react'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { Loader } from './components/Loader'
import { Navbar } from './components/Navbar'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Products } from './components/sections/Products'
import { Seeds } from './components/sections/Seeds'
import { Contact } from './components/sections/Contact'
import { Footer } from './components/sections/Footer'

// Defer the WebGL bundle so first paint stays fast.
const Experience = lazy(() =>
  import('./three/Experience').then((m) => ({ default: m.Experience }))
)

export default function App() {
  const [ready, setReady] = useState(false)

  useSmoothScroll()

  return (
    <>
      <Loader onDone={() => setReady(true)} />

      <div className="grain" aria-hidden />

      <Suspense fallback={null}>
        <Experience />
      </Suspense>

      <div className="content-layer">
        <Navbar />
        <main>
          <Hero ready={ready} />
          <About />
          <Products />
          <Seeds />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
