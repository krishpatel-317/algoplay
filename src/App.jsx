import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell.jsx'
import { ScrollToTop } from './components/layout/ScrollToTop.jsx'
import { DEFAULT_GLASS_FILTER } from './utils/glassMode.js'
import { resolveLegacyTopic } from './utils/catalogUtils.js'
import { HomePage } from './pages/HomePage.jsx'
import { CategoryPage } from './pages/CategoryPage.jsx'
import { TopicPage } from './pages/TopicPage.jsx'
import { QuizPage } from './pages/QuizPage.jsx'
import { AdminPage } from './pages/AdminPage.jsx'
import { StyleguidePage } from './pages/StyleguidePage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'

function LegacyTopicRedirect() {
  const { topic } = useParams()
  const target = resolveLegacyTopic(topic)
  if (!target) {
    return <NotFoundPage />
  }
  return <Navigate to={target} replace />
}

function App() {
  const [filterConfig, setFilterConfig] = useState(DEFAULT_GLASS_FILTER)

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<AppShell filterConfig={filterConfig} />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/topics/:category" element={<CategoryPage />} />
          <Route path="/visualize/:category/:group/:item" element={<TopicPage />} />
          <Route path="/visualize/:topic" element={<LegacyTopicRedirect />} />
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
