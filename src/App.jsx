import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell.jsx'
import { ScrollToTop } from './components/layout/ScrollToTop.jsx'
import { DEFAULT_GLASS_FILTER } from './utils/glassMode.js'
import { HomePage } from './pages/HomePage.jsx'
import { CategoryPage } from './pages/CategoryPage.jsx'
import { TopicPage } from './pages/TopicPage.jsx'
import { QuizPage } from './pages/QuizPage.jsx'
import { AdminPage } from './pages/AdminPage.jsx'
import { StyleguidePage } from './pages/StyleguidePage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'

function App() {
  const [filterConfig, setFilterConfig] = useState(DEFAULT_GLASS_FILTER)

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<AppShell filterConfig={filterConfig} />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/topics/:category" element={<CategoryPage />} />
          <Route path="/visualize/:topic" element={<TopicPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route
            path="/styleguide"
            element={
              <StyleguidePage
                filterConfig={filterConfig}
                onFilterConfigChange={setFilterConfig}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
