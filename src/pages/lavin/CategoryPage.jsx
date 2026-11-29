import { useEffect } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useBooking } from '../../context/BookingContext'
import { useLavinCopy } from '../../lavin/copy'
import { aromas, getCategory, pick, priceLabel, servicesFor } from '../../lavin/catalog'
import { whatsappLink } from '../../lavin/studio'

const sectionOrder = {
  masajes: ['individual'],
  'rituales-faciales': ['facial', 'body', 'bath'],
  'rituales-combinados': ['individual', 'couple'],
  'tratamientos-corporales': ['body'],
}

const CategoryPage = () => {
  const { categoryId } = useParams()
  const location = useLocation()
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const { openBookingModal } = useBooking()
  const category = getCategory(categoryId)
  const items = servicesFor(categoryId)

  useEffect(() => {
    if (!location.hash) return undefined
    const timer = window.setTimeout(() => {
      document.querySelector(location.hash)?.scrollIntoView({ block: 'start' })
    }, 60)
    return () => window.clearTimeout(timer)
  }, [location.hash, categoryId])

  if (!category) {
    return (
      <section className="plain-page">
        <h1>{copy.category.missing}</h1>
        <Link to="/experiencias">{copy.category.back}</Link>
      </section>
    )
  }

  const titles = {
    individual: categoryId === 'rituales-combinados' ? copy.category.ritualsOne : copy.category.individual,
    facial: copy.category.facial,
    body: categoryId === 'tratamientos-corporales' ? copy.category.treatments : copy.category.body,
    bath: copy.category.bath,
    couple: copy.category.ritualsTwo,
  }

  const groups = (sectionOrder[categoryId] || []).map((section) => ({
    section,
    title: titles[section],
    items: items.filter((item) => item.section === section),
  })).filter((group) => group.items.length)

  const inquireText = categoryId === 'complementos' ? copy.category.inquireExtra : copy.category.inquire

  return (
    <>
      <section className="page-hero short">
        <img
          src={category.hero}
          alt=""
          width={category.heroWidth}
          height={category.heroHeight}
          fetchPriority="high"
        />
        <div className="page-hero-scrim" />
        <div className="page-hero-copy">
          <p className="eyebrow">{pick(category.eyebrow, language)}</p>
          <h1>{pick(category.title, language)}</h1>
          <p className="hero-lead">{pick(category.intro, language)}</p>
        </div>
      </section>

      <section className="catalog-list">
        <p className="back-row">
          <Link to="/experiencias">{copy.category.back}</Link>
        </p>

        {category.inquiry && (
          <div className="inquiry-panel">
            <a className="gold-pill dark" href={whatsappLink(`${pick(category.title, language)} — Lavin`)}>
              {inquireText}
            </a>
          </div>
        )}

        {groups.map((group) => (
          <div key={group.section} id={group.section === 'couple' ? 'para-dos' : group.section} className="service-group">
            <h2>{group.title}</h2>
            <ul>
              {group.items.map((service) => (
                <li key={service.id} id={service.id} className="treatment">
                  <Link to={`/service/${service.id}`} className="treatment-photo">
                    <img src={service.image} alt="" width="1000" height="1000" loading="lazy" />
                  </Link>
                  <div>
                    <h3>
                      <Link to={`/service/${service.id}`}>{service.name}</Link>
                    </h3>
                    <p className="treatment-sub">{pick(service.subtitle, language)}</p>
                    <p>{pick(service.description, language)}</p>
                    <ul className="price-list">
                      {service.prices.map((entry) => (
                        <li key={`${entry.minutes}-${entry.amount}`}>
                          {priceLabel(entry, service, language)}
                          {entry.pack && (
                            <span>
                              {' '}· {copy.category.pack} — {entry.pack.amount} €
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                    <div className="treatment-actions">
                      <button
                        type="button"
                        className="gold-pill dark"
                        onClick={() => openBookingModal({
                          name: service.name,
                          duration: service.prices.find((entry) => entry.minutes)?.minutes || 60,
                        })}
                      >
                        {copy.category.reserve}
                      </button>
                      <Link className="text-link" to={`/tarjetas-de-regalo?servicio=${service.id}`}>
                        {copy.category.gift}
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {category.disclaimer && <p className="disclaimer">{pick(category.disclaimer, language)}</p>}

        {categoryId === 'rituales-faciales' && (
          <div className="aroma-block">
            <h2>{copy.category.aromaTitle}</h2>
            <ul>
              {aromas.map((aroma) => (
                <li key={aroma.id}>
                  <img src={aroma.image} alt="" width="800" height="533" loading="lazy" />
                  <strong>{aroma.name}</strong>
                  <span>{pick(aroma.note, language)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  )
}

export default CategoryPage
