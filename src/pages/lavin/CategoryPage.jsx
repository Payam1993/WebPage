import { useEffect, useState } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useLavinCopy } from '../../lavin/copy'
import { aromas, formatEuro, getCategory, pick, servicesFor } from '../../lavin/catalog'
import { reserveWhatsapp, whatsappLink } from '../../lavin/studio'

const sectionOrder = {
  masajes: ['individual'],
  'rituales-faciales': ['facial', 'body', 'bath'],
  'rituales-combinados': ['individual', 'couple'],
  'tratamientos-corporales': ['body'],
}

const AromaMark = ({ id }) => {
  if (id === 'rosemary') {
    return (
      <svg className="aroma-mark" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d="M40 70V18" />
        <path d="M40 28c-8 2-14 8-16 16" />
        <path d="M40 34c8 1 15 7 17 15" />
        <path d="M40 42c-9 1-16 7-18 15" />
        <path d="M40 46c8 2 14 8 15 16" />
        <path d="M28 22c4 6 8 8 12 8s8-2 12-8" />
        <path d="M32 14c3 4 6 6 8 6s5-2 8-6" />
      </svg>
    )
  }
  if (id === 'cinnamon') {
    return (
      <svg className="aroma-mark" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <circle cx="34" cy="40" r="16" />
        <circle cx="34" cy="40" r="5" />
        <path d="M34 24v6M34 50v6M18 40h6M44 40h6" />
        <path d="M48 28c8 4 12 12 10 20" />
        <path d="M54 26c8 5 11 14 8 22" />
        <path d="M46 52c6 6 8 12 6 18" />
      </svg>
    )
  }
  return (
    <svg className="aroma-mark" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M28 68c8-10 10-22 8-36" />
      <path d="M36 32c-2-8 0-16 6-22 2 8 1 16-2 22" />
      <path d="M34 40c-6-4-8-12-6-18 6 2 10 8 10 16" />
      <path d="M38 48c-7-2-12-8-12-16 7 1 12 7 13 15" />
      <path d="M46 66c2-12-2-24-10-34" />
      <circle cx="54" cy="50" r="6" />
      <circle cx="54" cy="50" r="2" />
      <path d="M54 44c2-6 6-8 10-8" />
    </svg>
  )
}

const TreatmentCard = ({ service, language, copy }) => {
  const options = service.prices.filter((entry) => entry.amount != null)
  const [selected, setSelected] = useState(0)
  const [count, setCount] = useState(1)
  const current = options[selected] || options[0]
  const total = current ? current.amount * count : 0
  const minutes = current?.minutes ? current.minutes * count : null
  const unit = service.perCouple ? copy.category.perCouple : copy.category.perPerson
  const message = [
    service.name,
    current?.minutes ? `${current.minutes} min` : null,
    count > 1 ? `× ${count}` : null,
    total ? formatEuro(total) : null,
  ].filter(Boolean).join(' · ')

  return (
    <article className="treatment">
      <span className="treatment-photo">
        <img src={service.image} alt="" width="1000" height="1000" loading="lazy" />
      </span>
      <span className="treatment-copy">
        <h3>{service.name}</h3>
        <p className="treatment-sub">{pick(service.subtitle, language)}</p>
        <p>{pick(service.description, language)}</p>
      </span>
      <div className="duration-panel">
        <p>{copy.category.chooseDuration}</p>
        <div className="duration-options">
          {options.map((entry, index) => {
            const extra = current && entry.amount > current.amount ? entry.amount - current.amount : 0
            return (
              <button
                key={`${entry.minutes}-${entry.amount}`}
                type="button"
                className={index === selected ? 'is-on' : ''}
                onClick={() => setSelected(index)}
              >
                <span>{entry.minutes == null ? formatEuro(entry.amount) : `${entry.minutes} min`}</span>
                {extra > 0 && <small>+{extra} €</small>}
              </button>
            )
          })}
        </div>
        <div className="duration-summary">
          <p>
            {copy.category.totalDuration}
            {minutes != null && (
              <span className="duration-clock">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 8v4l2.5 2" />
                </svg>
                {minutes} min
              </span>
            )}
          </p>
          <p className="duration-price">
            <strong>{formatEuro(total)}</strong>
            <small>{unit}</small>
          </p>
        </div>
        {current?.pack && (
          <p className="duration-pack">{copy.category.pack} — {current.pack.amount} €</p>
        )}
        <div className="duration-book">
          <div className="qty">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="12" cy="8" r="3" />
              <path d="M6 19c1.2-3 3.2-4.5 6-4.5S16.8 16 18 19" />
            </svg>
            <button type="button" onClick={() => setCount((value) => Math.max(1, value - 1))} aria-label="−">−</button>
            <span>{count}</span>
            <button type="button" onClick={() => setCount((value) => value + 1)} aria-label="+">+</button>
          </div>
          <a
            className="reserve-bar"
            href={reserveWhatsapp(language, message)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.category.reserve}
          </a>
        </div>
      </div>
    </article>
  )
}

const CategoryPage = () => {
  const { categoryId } = useParams()
  const location = useLocation()
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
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
  const chapter = Number.parseInt(category.order, 10)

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

        {groups.map((group, index) => (
          <div key={group.section} id={group.section === 'couple' ? 'para-dos' : group.section} className="service-group">
            <div className="service-group-head">
              <h2>
                <span className="section-index">{chapter}.{index + 1}</span>
                {group.title}
              </h2>
              <span className="section-plus" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </div>
            <ul>
              {group.items.map((service) => (
                <li key={service.id} id={service.id}>
                  <TreatmentCard service={service} language={language} copy={copy} />
                </li>
              ))}
            </ul>
          </div>
        ))}

        {category.disclaimer && <p className="disclaimer">{pick(category.disclaimer, language)}</p>}

        {categoryId === 'rituales-faciales' && (
          <div className="aroma-block">
            <h2><span>{copy.category.aromaTitle}</span></h2>
            <ul>
              {aromas.map((aroma) => (
                <li key={aroma.id}>
                  <AromaMark id={aroma.id} />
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
