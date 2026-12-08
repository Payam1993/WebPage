import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { reserveWhatsapp } from '../lavin/studio'

const copy = {
  es: {
    title: 'Reserva por WhatsApp',
    body: 'Este enlace ya no abre el calendario antiguo. El estudio confirma la cita por WhatsApp.',
    action: 'Escribir por WhatsApp',
    home: 'Volver al inicio',
  },
  en: {
    title: 'Book on WhatsApp',
    body: 'This link no longer opens the old calendar. The studio confirms the appointment on WhatsApp.',
    action: 'Message on WhatsApp',
    home: 'Back to home',
  },
  ca: {
    title: 'Reserva per WhatsApp',
    body: 'Aquest enllaç ja no obre el calendari antic. L’estudi confirma la cita per WhatsApp.',
    action: 'Escriure per WhatsApp',
    home: 'Tornar a l’inici',
  },
}

const StaffLinkBooking = () => {
  const { language } = useLanguage()
  const text = copy[language] || copy.es

  return (
    <main className="book-link-handoff">
      <h1>{text.title}</h1>
      <p>{text.body}</p>
      <a className="gold-pill" href={reserveWhatsapp(language)} target="_blank" rel="noopener noreferrer">
        {text.action}
      </a>
      <p>
        <Link to="/">{text.home}</Link>
      </p>
    </main>
  )
}

export default StaffLinkBooking
