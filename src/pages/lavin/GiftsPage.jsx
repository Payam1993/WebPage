import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useLavinCopy } from '../../lavin/copy'
import { readField } from '../../lavin/siteContent'
import { useSiteContent } from '../../lavin/SiteContentContext'
import { getService } from '../../lavin/catalog'
import { studio, whatsappLink } from '../../lavin/studio'

const GiftsPage = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const page = useSiteContent().pages.gifts
  const [params] = useSearchParams()
  const service = getService(params.get('servicio'))

  const message = useMemo(() => {
    const name = service?.name
    if (language === 'en') {
      return name
        ? `Hello, I would like a Lavin gift card for ${name}.`
        : 'Hello, I would like to ask about a Lavin gift card.'
    }
    if (language === 'ca') {
      return name
        ? `Hola, vull una targeta regal Lavin per a ${name}.`
        : 'Hola, vull informació sobre una targeta regal Lavin.'
    }
    return name
      ? `Hola, quiero una tarjeta regalo Lavin para ${name}.`
      : 'Hola, quiero información sobre una tarjeta regalo Lavin.'
  }, [language, service])

  return (
    <>
      <section className="page-hero">
        <img
          src={page.image}
          alt="Copas y rosas en una mesa del estudio"
          width="900"
          height="900"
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
        </div>
      </section>
      <section className="plain-page">
        {service && (
          <p className="chosen">
            {copy.gifts.chosen}: <strong>{service.name}</strong>
          </p>
        )}
        <div className="treatment-actions">
          <a className="gold-pill dark" href={whatsappLink(message)}>{copy.gifts.whatsapp}</a>
          <a className="text-link" href={`tel:${studio.phoneTel}`}>{copy.gifts.call}</a>
        </div>
        <p>{copy.gifts.corporate}</p>
      </section>
    </>
  )
}

export default GiftsPage
