import { useEffect, lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import { BookingProvider } from './context/BookingContext'
import { SiteContentProvider } from './lavin/SiteContentContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/lavin/HomePage'
import ExperienciasPage from './pages/lavin/ExperienciasPage'
import CategoryPage from './pages/lavin/CategoryPage'
import EstudioPage from './pages/lavin/EstudioPage'
import EspacioPage from './pages/lavin/EspacioPage'
import AboutPage from './pages/lavin/AboutPage'
import GiftsPage from './pages/lavin/GiftsPage'
import ClubPage from './pages/lavin/ClubPage'
import ContactPage from './pages/lavin/ContactPage'
import ServicePage from './pages/lavin/ServicePage'
import './styles/lavin.css'
import './App.css'

const WorkWithUs = lazy(() => import('./components/WorkWithUs'))
const StaffLinkBooking = lazy(() => import('./pages/StaffLinkBooking'))

function AppContent() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="app noise-overlay">
      <div className="lavin-public" id="top">
        <Navbar />
        <main id="main">
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/experiencias" element={<ExperienciasPage />} />
              <Route path="/experiencias/:categoryId" element={<CategoryPage />} />
              <Route path="/el-estudio" element={<EstudioPage />} />
              <Route path="/el-estudio/espacio" element={<EspacioPage />} />
              <Route path="/sobre-nosotros" element={<AboutPage />} />
              <Route path="/tarjetas-de-regalo" element={<GiftsPage />} />
              <Route path="/club-lavin" element={<ClubPage />} />
              <Route path="/contacto" element={<ContactPage />} />
              <Route path="/service/:serviceId" element={<ServicePage />} />
              <Route path="/work-with-us" element={<WorkWithUs />} />
              <Route path="/book-link/:token" element={<StaffLinkBooking />} />
              <Route path="/area-personal" element={<Navigate to="/" replace />} />
              <Route path="/staff/*" element={<Navigate to="/" replace />} />
              <Route path="/administration/*" element={<Navigate to="/" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </div>
  )
}

function App() {
  return (
    <LanguageProvider>
      <BookingProvider>
        <SiteContentProvider>
          <Router>
            <AppContent />
          </Router>
        </SiteContentProvider>
      </BookingProvider>
    </LanguageProvider>
  )
}

export default App
