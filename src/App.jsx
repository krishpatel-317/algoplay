import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { AppBackground } from './components/AppBackground.jsx'
import { GlassCard, NavPill } from './components/ui'
import { StyleguidePage } from './pages/StyleguidePage.jsx'

function SetupHome() {
  return (
    <main className="min-h-screen flex items-center justify-center p-page-margin">
      <GlassCard className="max-w-md w-full p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
        <h1 className="font-display text-display-lg-mobile text-ink">
          AlgoPlay
        </h1>
        <p className="font-body text-body-md text-muted">
          Design tokens and UI primitives are ready. Real pages are not built yet.
        </p>
        <NavPill to="/styleguide" icon={<ArrowRight size={15} strokeWidth={1.75} />}>
          Open Styleguide
        </NavPill>
      </GlassCard>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppBackground />
      <Routes>
        <Route path="/" element={<SetupHome />} />
        <Route path="/styleguide" element={<StyleguidePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
