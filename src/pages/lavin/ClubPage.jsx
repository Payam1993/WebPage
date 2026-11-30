import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useLavinCopy } from '../../lavin/copy'
import { readField } from '../../lavin/siteContent'
import { useSiteContent } from '../../lavin/SiteContentContext'
import { studio, whatsappLink } from '../../lavin/studio'

const ClubPage = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const page = useSiteContent().pages.club
  const message = language === 'en'
    ? 'Hello, I would like to ask about Club Lavin.'
    : language === 'ca'
      ? 'Hola, vull informació sobre el Club Lavin.'
      : 'Hola, quiero información sobre el Club Lavin.'

  return (
    <>
      <section className="page-hero">
        <img
          src={page.image}
          alt="Lounge de Lavin"
          width="1200"
          height="1200"
          fetchPriority="high"
        />
        <div className="page-hero-scrim" />
        <div className="page-hero-copy">
          <p className="eyebrow">{readField(page.eyebrow, language)}</p>
          <h1>
            <span>{readField(page.titleA, language)}</span>
            <span className="italic">{readField(page.titleB, language)}</span>
          </h1>
          <p className="hero-lead">{readField(page.lead, language)}</p>
          <a className="gold-pill" href={whatsappLink(message)}>{copy.club.cta}</a>
        </div>
      </section>
      <section className="plain-page">
        <h2>{copy.club.contact}</h2>
        <p><a href={`tel:${studio.phoneTel}`}>{studio.phoneDisplay}</a></p>
        <p><a href={`mailto:${studio.email}`}>{studio.email}</a></p>
        <p><Link to="/contacto">{copy.footer.contact}</Link></p>
      </section>
    </>
  )
}

export default ClubPage
