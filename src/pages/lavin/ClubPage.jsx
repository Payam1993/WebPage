import { useLanguage } from '../../context/LanguageContext'
import { useLavinCopy } from '../../lavin/copy'
import { whatsappLink } from '../../lavin/studio'

const icons = {
  lotus: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 26c-4.2-2.4-7.2-6.2-7.2-10.4 0-2.6 1.5-4.6 3.4-5.6.4 2.6 1.8 4.6 3.8 5.8 2-1.2 3.4-3.2 3.8-5.8 1.9 1 3.4 3 3.4 5.6C23.2 19.8 20.2 23.6 16 26Z" />
      <path d="M16 16.2c-1.4-2.2-2.2-4.6-2.2-7.1C13.8 6.4 14.8 4.4 16 3.4c1.2 1 2.2 3 2.2 5.7 0 2.5-.8 4.9-2.2 7.1Z" />
    </svg>
  ),
  tag: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M5.5 16.2 16.2 5.5h8.3v8.3L13.8 24.5a2.2 2.2 0 0 1-3.1 0L5.5 19.3a2.2 2.2 0 0 1 0-3.1Z" />
      <circle cx="20.4" cy="11.6" r="1.3" />
    </svg>
  ),
  swap: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M7 12h15.5M19 8.5 22.8 12 19 15.5" />
      <path d="M25 20H9.5M13 16.5 9.2 20 13 23.5" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect x="6" y="8" width="20" height="17" rx="2" />
      <path d="M6 13.5h20M11 6v4M21 6v4" />
    </svg>
  ),
  stack: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 6.5 26 11.5 16 16.5 6 11.5Z" />
      <path d="M6 16.2 16 21.2 26 16.2" />
      <path d="M6 20.6 16 25.6 26 20.6" />
    </svg>
  ),
  glasses: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M8 8.5h6.2L13 20.5c-.2 1.6-1.5 2.7-3.1 2.7S7 22.1 6.8 20.5Z" />
      <path d="M17.8 8.5H24l-1.2 12c-.2 1.6-1.5 2.7-3.1 2.7s-2.9-1.1-3.1-2.7Z" />
      <path d="M9.8 24.8h4.2M18.2 24.8h4.2" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="m16 5.2 2.7 6.4 6.9.6-5.2 4.6 1.6 6.8L16 19.8l-6 3.8 1.6-6.8-5.2-4.6 6.9-.6Z" />
    </svg>
  ),
  people: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="12" cy="11" r="3.1" />
      <circle cx="21" cy="12" r="2.6" />
      <path d="M5.8 24.2c.6-3.6 3.2-5.6 6.2-5.6s5.6 2 6.2 5.6" />
      <path d="M18.2 23.6c.5-2.5 2.2-4 4.4-4 2 0 3.6 1.2 4.3 3.2" />
    </svg>
  ),
  gift: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect x="6.5" y="13" width="19" height="12.5" rx="1.4" />
      <path d="M6.5 17.2h19M16 13v12.5" />
      <path d="M16 13c-2.4-3.6-6.2-3.4-6.2-1.1 0 1.6 2.2 2.2 6.2 1.1Z" />
      <path d="M16 13c2.4-3.6 6.2-3.4 6.2-1.1 0 1.6-2.2 2.2-6.2 1.1Z" />
    </svg>
  ),
}

const joinMessage = (language, planName) => {
  if (language === 'en') {
    return planName
      ? `Hello, I would like to join ${planName} at Lavin.`
      : 'Hello, I would like to join the Lavin Members Club.'
  }
  if (language === 'ca') {
    return planName
      ? `Hola, vull unir-me a ${planName} a Lavin.`
      : 'Hola, vull unir-me al Lavin Members Club.'
  }
  return planName
    ? `Hola, quiero unirme a ${planName} en Lavin.`
    : 'Hola, quiero unirme al Lavin Members Club.'
}

const ClubIcon = ({ name }) => (
  <span className="club-icon">{icons[name]}</span>
)

const ClubPage = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const club = copy.club

  return (
    <>
      <section className="club-hero">
        <img
          src="/lavin/club/banner.png"
          alt=""
          width="2170"
          height="725"
          fetchPriority="high"
        />
        <div className="club-hero-copy">
          <p className="club-kicker">{club.eyebrow}</p>
          <h1>
            <span>{club.titleA}</span>
            <span>{club.titleB}</span>
          </h1>
          <p>{club.lead}</p>
          <a className="club-join" href={whatsappLink(joinMessage(language))}>
            {club.cta}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="club-page">
        <div className="club-benefits">
          <h2>{club.benefitsTitle}</h2>
          <ul className="club-benefit-grid">
            {club.benefits.map((item) => (
              <li key={item.title}>
                <ClubIcon name={item.icon} />
                <p><strong>{item.title}:</strong> {item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="club-plans">
          {club.plans.map((plan, index) => (
            <article key={plan.id} className={`club-plan${plan.featured ? ' is-featured' : ''}`}>
              <img src={plan.image} alt={plan.name} width="309" height="180" loading="lazy" />
              <h2>
                <span>{index + 1}.</span> {plan.name}
              </h2>
              <p className="club-plan-lead">{plan.lead}</p>
              <div className="club-prices">
                <p>
                  <span>{club.individual}</span>
                  <strong>{plan.individual} €</strong>
                  <small>{club.perMonth}</small>
                </p>
                <p>
                  <span>{club.couple}</span>
                  <strong>{plan.couple} €</strong>
                  <small>{club.perMonth}</small>
                </p>
              </div>
              <ul>
                {plan.includes.map((item) => (
                  <li key={item.text}>
                    <ClubIcon name={item.icon} />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
              <p className="club-total">{plan.total}</p>
              <a className="club-join" href={whatsappLink(joinMessage(language, plan.name))}>
                {plan.cta}
                <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>

        <div className="club-conditions">
          <h2>{club.conditionsTitle}</h2>
          <ul>
            {club.conditions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="club-close">
        <img src="/lavin/club/footer.png" alt="" width="1024" height="196" loading="lazy" />
        <div>
          <h2>{club.closeTitle}</h2>
          <p className="club-close-lead">{club.closeLead}</p>
          <div className="club-close-rule" aria-hidden="true"><span /></div>
          <p>{club.closeText}</p>
        </div>
      </section>
    </>
  )
}

export default ClubPage
