import { useLanguage } from '../../context/LanguageContext'
import { useBooking } from '../../context/BookingContext'
import { useLavinCopy } from '../../lavin/copy'
import { studio } from '../../lavin/studio'

const ContactPage = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const { openBookingModal } = useBooking()

  return (
    <>
      <section className="page-hero">
        <img
          src="/lavin/room-reception.webp"
          alt="Zona de recepción de Lavin"
          width="1200"
          height="1200"
          fetchPriority="high"
        />
        <div className="page-hero-scrim" />
        <div className="page-hero-copy">
          <p className="eyebrow">{copy.contact.eyebrow}</p>
          <h1>
            <span>{copy.contact.titleA}</span>
            <span className="italic">{copy.contact.titleB}</span>
          </h1>
          <p className="hero-lead">{copy.contact.lead}</p>
          <button type="button" className="gold-pill" onClick={() => openBookingModal()}>
            {copy.contact.book}
          </button>
        </div>
      </section>
      <section className="contact-grid">
        <div>
          <h2>{copy.contact.address}</h2>
          {studio.address.map((line) => <p key={line}>{line}</p>)}
          <a href={studio.maps} target="_blank" rel="noopener noreferrer">{copy.contact.directions}</a>
        </div>
        <div>
          <h2>{copy.contact.phone}</h2>
          <p><a href={`tel:${studio.phoneTel}`}>{studio.phoneDisplay}</a></p>
          <p><a href={studio.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
        </div>
        <div>
          <h2>{copy.contact.email}</h2>
          <p><a href={`mailto:${studio.email}`}>{studio.email}</a></p>
        </div>
        <div>
          <h2>{copy.contact.hours}</h2>
          <p className="hours-block">{studio.hours[language] || studio.hours.es}</p>
        </div>
      </section>
    </>
  )
}

export default ContactPage
