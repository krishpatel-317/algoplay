import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { AppBackground } from './components/AppBackground.jsx'
import {
  GlassCard,
  GlassFilterDefs,
  NavPill,
} from './components/ui'
import { DEFAULT_GLASS_FILTER } from './utils/glassMode.js'
import { StyleguidePage } from './pages/StyleguidePage.jsx'

function SetupHome() {
  return (
    <main className="min-h-screen flex items-center justify-center p-page-margin">
      <GlassCard className="max-w-md w-full p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
        <h1 className="font-display text-display-lg-mobile text-ink">
          AlgoPlay
        </h1>
        <p className="font-body text-body-md text-muted">
          Design tokens and liquid glass primitives are ready. Real pages are not built yet.
        </p>
        <NavPill to="/styleguide" icon={<ArrowRight size={15} strokeWidth={1.75} />}>
          Open Styleguide
        </NavPill>
      </GlassCard>
    </main>
  )
}

function App() {
  const [filterConfig, setFilterConfig] = useState(DEFAULT_GLASS_FILTER)

  return (
    <BrowserRouter>
      {/* Mounted once at app root: #algoplay-glass filter + icon gradient defs */}
      <GlassFilterDefs
        scale={filterConfig.scale}
        baseFrequency={filterConfig.baseFrequency}
        turbulenceBlur={filterConfig.turbulenceBlur}
      />
      <AppBackground />
      <Routes>
        <Route path="/" element={<SetupHome />} />
        <Route
          path="/styleguide"
          element={
            <StyleguidePage
              filterConfig={filterConfig}
              onFilterConfigChange={setFilterConfig}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
