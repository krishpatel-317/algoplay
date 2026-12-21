import { Link, Outlet } from 'react-router-dom'
import { AppBackground } from '../AppBackground.jsx'
import { GlassFilterDefs } from '../ui'
import { AppNavbar } from './AppNavbar.jsx'
import { PageContainer } from './PageContainer.jsx'
import { DEFAULT_GLASS_FILTER } from '../../utils/glassMode.js'

export function AppShell({ filterConfig = DEFAULT_GLASS_FILTER }) {
  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-3 focus:py-2 focus:rounded focus:bg-cobalt focus:text-white focus:font-label focus:text-label-md"
      >
        Skip to content
      </a>

      {/* Mounted once at app root: #algoplay-glass filter + icon gradient defs */}
      <GlassFilterDefs
        scale={filterConfig.scale}
        baseFrequency={filterConfig.baseFrequency}
        turbulenceBlur={filterConfig.turbulenceBlur}
      />
      <AppBackground />

      <AppNavbar filterConfig={filterConfig} />

      <div className="flex-1 flex flex-col">
        <Outlet />
      </div>

      <footer className="border-t border-ink/12 mt-auto">
        <PageContainer className="py-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-muted">
            AlgoPlay — an interactive lab notebook for data structures and algorithms.
          </p>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-gutter-md font-code text-code-sm text-muted"
          >
            <Link to="/" className="glass-interactive rounded px-2 py-1 -mx-2 inline-flex items-center">
              <span>Topics</span>
            </Link>
            <Link to="/quiz" className="glass-interactive rounded px-2 py-1 -mx-2 inline-flex items-center">
              <span>Quiz</span>
            </Link>
            <Link to="/admin" className="glass-interactive rounded px-2 py-1 -mx-2 inline-flex items-center">
              <span>Admin</span>
            </Link>
            <Link to="/styleguide" className="glass-interactive rounded px-2 py-1 -mx-2 inline-flex items-center">
              <span>Styleguide</span>
            </Link>
          </nav>
        </PageContainer>
      </footer>
    </div>
  )
}
