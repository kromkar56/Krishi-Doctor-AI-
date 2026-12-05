import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import { ToastProvider } from './components/Toast'
import Home from './pages/Home'
import Detect from './pages/Detect'
import Results from './pages/Results'
import HistoryPage from './pages/History'
import SupportedCrops from './pages/SupportedCrops'
import HowItWorks from './pages/HowItWorks'
import About from './pages/About'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <ToastProvider>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="detect-disease" element={<Detect />} />
          <Route path="diagnosis/:reportId" element={<Results />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="supported-crops" element={<SupportedCrops />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ToastProvider>
  )
}
