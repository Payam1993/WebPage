import { Link, useParams } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useLavinCopy } from '../../lavin/copy'
import { getCategory, getService, pick, priceLabel } from '../../lavin/catalog'
import { giftWhatsapp, reserveWhatsapp } from '../../lavin/studio'

const ServicePage = () => {
  const { serviceId } = useParams()
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const service = getService(serviceId)

  if (!service) {
    return (
      <article className="service-page">
        <section className="page-hero short">
          <div className="page-hero-copy">
            <h1>{copy.service.missing}</h1>
            <p className="back-row">
              <Link to="/experiencias">{copy.nav.experiencias}</Link>
            </p>
          </div>
        </section>
      </article>
    )
  }

  const category = getCategory(service.category)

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
          <a
            className="gold-pill dark"
            href={reserveWhatsapp(language, service.name)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.service.reserve}
          </a>
          <a
            className="gold-pill"
            href={giftWhatsapp(language, service.name)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.service.gift}
          </a>
        </div>
      </section>
    </article>
  )
}

export default ServicePage
