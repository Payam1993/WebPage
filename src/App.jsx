import { useState, useEffect, lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { LanguageProvider } from './context/LanguageContext'
import { AuthProvider } from './context/AuthContext'
import { BookingProvider } from './context/BookingContext'
import { SiteContentProvider } from './lavin/SiteContentContext'
import StaffAreaPage from './pages/lavin/StaffAreaPage'
import { getBrand } from './core/brand'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/lavin/HomePage'
import ExperienciasPage from './pages/lavin/ExperienciasPage'
import CategoryPage from './pages/lavin/CategoryPage'
import EstudioPage from './pages/lavin/EstudioPage'
import AboutPage from './pages/lavin/AboutPage'
import GiftsPage from './pages/lavin/GiftsPage'
import ClubPage from './pages/lavin/ClubPage'
import ContactPage from './pages/lavin/ContactPage'
import ServicePage from './pages/lavin/ServicePage'
import './styles/lavin.css'
import Loader from './components/Loader'
import StaffLogin from './components/StaffLogin'
import ProtectedRoute from './components/ProtectedRoute'
import AdminProtectedRoute from './components/AdminProtectedRoute'
import RoleProtectedRoute from './components/RoleProtectedRoute'
import WorkWithUs from './components/WorkWithUs'
import { ROLES } from './context/AuthContext'

// Erotic Brand - Lazy loaded for code splitting
const EroticApp = lazy(() => import('./erotic/EroticApp'))

// Staff Admin Pages
import AdminLayout from './pages/staff/AdminLayout'
import Reports from './pages/staff/Reports'
import CostsManagement from './pages/staff/CostsManagement'
import Reservations from './pages/staff/Reservations'
import Calendar from './pages/staff/Calendar'
import Todo from './pages/staff/Todo'
import PendingConfirmations from './pages/staff/PendingConfirmations'
import CreateLink from './pages/staff/CreateLink'
import ProfileSettings from './pages/staff/ProfileSettings'
import StaffLinkBooking from './pages/StaffLinkBooking'

// Administration Pages (Admin-only)
import AdministrationLayout from './pages/administration/AdministrationLayout'
import Reporting from './pages/administration/Reporting'
import StaticData from './pages/administration/StaticData'
import DailyData from './pages/administration/DailyData'
import DailyConfirmation from './pages/administration/DailyConfirmation'
import StaffManagement from './pages/administration/StaffManagement'
import WebsiteContent from './pages/administration/WebsiteContent'

import './App.css'

// Detect brand once at app initialization
const currentBrand = getBrand()

/**
 * CursorWrapper - Only shows custom cursor on non-staff routes
 */
function CursorWrapper({ variant }) {
  const location = useLocation()
  
  // Don't render cursor on staff/admin routes
  if (location.pathname.startsWith('/staff') || location.pathname.startsWith('/administration')) {
    return null
  }
  
  return null
}

/**
 * NormalAppContent - The standard public UI (confessionbarcelona.com)
 */
function NormalAppContent({ loading, cursorVariant, setCursorVariant }) {
  const location = useLocation()

  useEffect(() => {
    if (location.pathname.startsWith('/staff') || location.pathname.startsWith('/administration')) return
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="app noise-overlay">
      <CursorWrapper variant={cursorVariant} />
      
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" />
        ) : (
          <Routes>
            {/* Staff Login Route */}
            <Route path="/staff" element={<StaffLogin setCursorVariant={setCursorVariant} />} />

            {/* Staff Admin Routes - Protected, uses AdminLayout */}
            <Route
              path="/staff/*"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route path="reports" element={<Reports />} />
              <Route
                path="costs"
                element={
                  <RoleProtectedRoute roles={[ROLES.ADMIN, ROLES.MINI_ADMIN]}>
                    <CostsManagement />
                  </RoleProtectedRoute>
                }
              />
              <Route
                path="reservations"
                element={
                  <RoleProtectedRoute roles={[ROLES.ADMIN, ROLES.USER]}>
                    <Reservations />
                  </RoleProtectedRoute>
                }
              />
              <Route
                path="calendar"
                element={
                  <RoleProtectedRoute roles={[ROLES.ADMIN, ROLES.MINI_ADMIN, ROLES.USER]}>
                    <Calendar />
                  </RoleProtectedRoute>
                }
              />
              <Route
                path="to-do"
                element={
                  <RoleProtectedRoute roles={[ROLES.ADMIN, ROLES.MINI_ADMIN, ROLES.USER]}>
                    <Todo />
                  </RoleProtectedRoute>
                }
              />
              <Route
                path="create-link"
                element={
                  <RoleProtectedRoute roles={[ROLES.ADMIN, ROLES.USER]}>
                    <CreateLink />
                  </RoleProtectedRoute>
                }
              />
              <Route
                path="pending-confirmations"
                element={
                  <RoleProtectedRoute roles={[ROLES.ADMIN, ROLES.MINI_ADMIN]}>
                    <PendingConfirmations />
                  </RoleProtectedRoute>
                }
              />
              <Route
                path="assigned-task"
                element={<Navigate to="/staff/pending-confirmations" replace />}
              />
              <Route
                path="staff-management"
                element={
                  <AdminProtectedRoute>
                    <StaffManagement />
                  </AdminProtectedRoute>
                }
              />
              <Route path="profile" element={<ProfileSettings />} />
            </Route>

            {/* Administration Routes - Admin-only, uses AdministrationLayout */}
            <Route
              path="/administration/*"
              element={
                <AdminProtectedRoute>
                  <AdministrationLayout />
                </AdminProtectedRoute>
              }
            >
              <Route index element={<Navigate to="reporting" replace />} />
              <Route path="reporting" element={<Reporting />} />
              <Route path="static-data" element={<StaticData />} />
              <Route path="website-content" element={<WebsiteContent />} />
              <Route path="daily-data" element={<DailyData />} />
              <Route path="daily-confirmation" element={<DailyConfirmation />} />
              <Route path="staff" element={<StaffManagement />} />
            </Route>

            {/* Public Routes - With Navbar/Footer */}
            <Route 
              path="/*" 
              element={
                <div key="main">
                  <div className="lavin-public" id="top">
                  <Navbar />
                  <main id="main">
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/experiencias" element={<ExperienciasPage />} />
                      <Route path="/experiencias/:categoryId" element={<CategoryPage />} />
                      <Route path="/el-estudio" element={<EstudioPage />} />
                      <Route path="/sobre-nosotros" element={<AboutPage />} />
                      <Route path="/tarjetas-de-regalo" element={<GiftsPage />} />
                      <Route path="/club-lavin" element={<ClubPage />} />
                      <Route path="/contacto" element={<ContactPage />} />
                      <Route path="/area-personal" element={<StaffAreaPage />} />
                      <Route path="/service/:serviceId" element={<ServicePage setCursorVariant={setCursorVariant} />} />
                      <Route path="/work-with-us" element={<WorkWithUs setCursorVariant={setCursorVariant} />} />
                      <Route path="/book-link/:token" element={<StaffLinkBooking />} />
                    </Routes>
                  </main>
                  <Footer />
                  </div>
                </div>
              }
            />
          </Routes>
        )}
      </AnimatePresence>
    </div>
  )
}

/**
 * EroticAppContent - The erotic brand UI (confessionerotic.com)
 * Staff routes are shared between both brands
 */
function EroticAppContent({ loading, setCursorVariant }) {
  const location = useLocation()
  
  // Staff/Admin routes are shared between both brands
  const isStaffRoute = location.pathname.startsWith('/staff') || location.pathname.startsWith('/administration')
  const isBookLinkRoute = location.pathname.startsWith('/book-link')

  if (isBookLinkRoute) {
    return (
      <div className="app noise-overlay">
        <Routes>
          <Route path="/book-link/:token" element={<StaffLinkBooking />} />
        </Routes>
      </div>
    )
  }
  
  if (isStaffRoute) {
    // Render staff routes without erotic styling
    return (
      <div className="app noise-overlay">
        <AnimatePresence mode="wait">
          {loading ? (
            <Loader key="loader" />
          ) : (
            <Routes>
              {/* Staff Login Route */}
              <Route path="/staff" element={<StaffLogin setCursorVariant={setCursorVariant} />} />

              {/* Staff Admin Routes - Protected, uses AdminLayout */}
              <Route
                path="/staff/*"
                element={
                  <ProtectedRoute>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="reports" element={<Reports />} />
                <Route
                  path="costs"
                  element={
                    <RoleProtectedRoute roles={[ROLES.ADMIN, ROLES.MINI_ADMIN]}>
                      <CostsManagement />
                    </RoleProtectedRoute>
                  }
                />
                <Route
                  path="reservations"
                  element={
                    <RoleProtectedRoute roles={[ROLES.ADMIN, ROLES.USER]}>
                      <Reservations />
                    </RoleProtectedRoute>
                  }
                />
                <Route
                  path="calendar"
                  element={
                    <RoleProtectedRoute roles={[ROLES.ADMIN, ROLES.MINI_ADMIN, ROLES.USER]}>
                      <Calendar />
                    </RoleProtectedRoute>
                  }
                />
                <Route
                  path="to-do"
                  element={
                    <RoleProtectedRoute roles={[ROLES.ADMIN, ROLES.MINI_ADMIN, ROLES.USER]}>
                      <Todo />
                    </RoleProtectedRoute>
                  }
                />
                <Route
                  path="create-link"
                  element={
                    <RoleProtectedRoute roles={[ROLES.ADMIN, ROLES.USER]}>
                      <CreateLink />
                    </RoleProtectedRoute>
                  }
                />
                <Route
                  path="pending-confirmations"
                  element={
                    <RoleProtectedRoute roles={[ROLES.ADMIN, ROLES.MINI_ADMIN]}>
                      <PendingConfirmations />
                    </RoleProtectedRoute>
                  }
                />
                <Route
                  path="assigned-task"
                  element={<Navigate to="/staff/pending-confirmations" replace />}
                />
                <Route
                  path="staff-management"
                  element={
                    <AdminProtectedRoute>
                      <StaffManagement />
                    </AdminProtectedRoute>
                  }
                />
                <Route path="profile" element={<ProfileSettings />} />
              </Route>

              {/* Administration Routes - Admin-only, uses AdministrationLayout */}
              <Route
                path="/administration/*"
                element={
                  <AdminProtectedRoute>
                    <AdministrationLayout />
                  </AdminProtectedRoute>
                }
              >
                <Route index element={<Navigate to="reporting" replace />} />
                <Route path="reporting" element={<Reporting />} />
                <Route path="static-data" element={<StaticData />} />
                <Route path="website-content" element={<WebsiteContent />} />
                <Route path="daily-data" element={<DailyData />} />
                <Route path="daily-confirmation" element={<DailyConfirmation />} />
                <Route path="staff" element={<StaffManagement />} />
              </Route>

              {/* Redirect any other route to home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          )}
        </AnimatePresence>
      </div>
    )
  }

  // Render Erotic public UI
  return (
    <Suspense fallback={<Loader />}>
      <EroticApp />
    </Suspense>
  )
}

function AppContent() {
  const [loading, setLoading] = useState(currentBrand === 'erotic')
  const [cursorVariant, setCursorVariant] = useState('default')

  useEffect(() => {
    if (currentBrand !== 'erotic') return undefined
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  // Render based on brand
  if (currentBrand === 'erotic') {
    return <EroticAppContent loading={loading} setCursorVariant={setCursorVariant} />
  }

  return <NormalAppContent loading={loading} cursorVariant={cursorVariant} setCursorVariant={setCursorVariant} />
}

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <BookingProvider>
          <SiteContentProvider>
            <Router>
              <AppContent />
            </Router>
          </SiteContentProvider>
        </BookingProvider>
      </LanguageProvider>
    </AuthProvider>
  )
}

export default App
