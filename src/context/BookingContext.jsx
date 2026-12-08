import { createContext, useContext } from 'react'
import { useLanguage } from './LanguageContext'
import { reserveWhatsapp } from '../lavin/studio'

const BookingContext = createContext(null)

export const useBooking = () => {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider')
  }
  return context
}

export const BookingProvider = ({ children }) => {
  const { language } = useLanguage()

  const openBookingModal = (serviceInfo = null) => {
    window.open(reserveWhatsapp(language, serviceInfo?.name), '_blank', 'noopener,noreferrer')
  }

  const closeBookingModal = () => {}

  return (
    <BookingContext.Provider value={{ openBookingModal, closeBookingModal }}>
      {children}
    </BookingContext.Provider>
  )
}
