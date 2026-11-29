import { Link, useParams } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useBooking } from '../../context/BookingContext'
import { useLavinCopy } from '../../lavin/copy'
import { getCategory, getService, pick, priceLabel } from '../../lavin/catalog'
import ServiceDetail from '../../components/ServiceDetail'

const ServicePage = ({ setCursorVariant }) => {
  const { serviceId } = useParams()
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const { openBookingModal } = useBooking()
  const service = getService(serviceId)

  if (!service) {
    return <ServiceDetail setCursorVariant={setCursorVariant} />
  }

  const category = getCategory(service.category)
  const bookable = service.prices.find((entry) => entry.minutes)

  return (
    <article className="service-page">
      <section className="page-hero short">
        <img src={service.image} alt="" width="1000" height="1000" fetchPriority="high" />
        <div className="page-hero-scrim" />
        <div className="page-hero-copy">
          <p className="eyebrow">{category ? pick(category.title, language) : ''}</p>
          <h1>{service.name}</h1>
          <p className="hero-lead">{pick(service.subtitle, language)}</p>
        </div>
      </section>
      <section className="service-body">
        <p className="back-row">
          <Link to={`/experiencias/${service.category}`}>{copy.service.back}</Link>
        </p>
        <p className="service-desc">{pick(service.description, language)}</p>
        <h2>{copy.service.duration}</h2>
        <ul className="price-list">
          {service.prices.map((entry) => (
            <li key={`${entry.minutes}-${entry.amount}`}>
              {priceLabel(entry, service, language)}
              {entry.pack && (
                <span>
                  {' '}· {copy.service.pack} — {entry.pack.amount} €
                </span>
              )}
            </li>
          ))}
        </ul>
        {category?.disclaimer && <p className="disclaimer">{pick(category.disclaimer, language)}</p>}
        <div className="treatment-actions">
          <button
            type="button"
            className="gold-pill dark"
            onClick={() => openBookingModal({
              name: service.name,
              duration: bookable?.minutes || 60,
            })}
          >
            {copy.service.reserve}
          </button>
          <Link className="text-link" to={`/tarjetas-de-regalo?servicio=${service.id}`}>
            {copy.service.gift}
          </Link>
        </div>
      </section>
    </article>
  )
}

export default ServicePage
