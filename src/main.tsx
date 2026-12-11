import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { RouterProvider, useRouter } from './router'
import { Cursor, Footer, Header, Preloader } from './components/Chrome'
import { initSmoothScroll } from './lib/motion'
import { initLiquidGlass } from './lib/liquidGlass'
import { projects, projectUrl } from './data'
import Home from './pages/Home'
import About from './pages/About'
import Work from './pages/Work'
import Project from './pages/Project'
import Involved from './pages/Involved'

function Routes() {
  const { path } = useRouter()
  const project = projects.find((p) => projectUrl(p) === path)
  if (project) return <Project p={project} key={project.slug} />
  if (path.startsWith('/get-involved')) return <Involved />
  if (path === '/about') return <About />
  if (path === '/work') return <Work />
  return <Home />
}

if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

function App() {
  useEffect(() => {
    initSmoothScroll()
    initLiquidGlass()
  }, [])
  return (
    <RouterProvider>
      <Preloader />
      <Header />
      <Routes />
      <Footer />
      <Cursor />
      <div className="grain" aria-hidden="true" />
    </RouterProvider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
