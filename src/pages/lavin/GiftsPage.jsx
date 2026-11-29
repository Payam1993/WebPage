import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useLavinCopy } from '../../lavin/copy'
import { getService } from '../../lavin/catalog'
import { studio, whatsappLink } from '../../lavin/studio'

const GiftsPage = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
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
          src="/lavin/cat-grupo.webp"
          alt="Copas y rosas en una mesa del estudio"
          width="900"
          height="900"
          fetchPriority="high"
        />
        <div className="page-hero-scrim" />
        <div className="page-hero-copy">
          <p className="eyebrow">{copy.gifts.eyebrow}</p>
          <h1>
            <span>{copy.gifts.titleA}</span>
            <span className="italic">{copy.gifts.titleB}</span>
          </h1>
          <p className="hero-lead">{copy.gifts.lead}</p>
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
