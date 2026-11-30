import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useLavinCopy } from '../../lavin/copy'
import { categories } from '../../lavin/catalog'
import { readField } from '../../lavin/siteContent'
import { useSiteContent } from '../../lavin/SiteContentContext'
import { reserveWhatsapp } from '../../lavin/studio'

const HomePage = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const content = useSiteContent()
  const preview = categories.slice(0, 3)

  return (
    <>
      <section className="home-hero">
        <img
          className="home-hero-photo"
          src={content.home.hero}
          alt="Sala de tratamiento de Lavin con bañera, velas y luz cálida"
          width="1672"
          height="941"
          fetchPriority="high"
        />
        <div className="home-hero-scrim" />
        <div className="home-hero-copy">
          <p className="eyebrow">{readField(content.home.eyebrow, language)}</p>
          <h1>
            <span>{readField(content.home.titleA, language)}</span>
            <span className="italic">{readField(content.home.titleB, language)}</span>
          </h1>
          <p className="hero-lead">{readField(content.home.lead, language)}</p>
          <a className="gold-pill" href={reserveWhatsapp(language)} target="_blank" rel="noopener noreferrer">
            {readField(content.home.cta, language)}
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="highlights">
          <p className="highlights-label"><span>{readField(content.offersLabel, language)}</span></p>
          <ul>
            {content.offers.map((offer) => (
              <li key={offer.id}>
                <Link to={offer.href}>
                  <img src={offer.image} alt="" width="280" height="280" />
                  <span className="offer-copy">
                    <strong>{readField(offer.title, language)}</strong>
                    <span className="offer-deal">
                      <span className="offer-percent">
                        {offer.discount}
                        <small>{readField(content.discountWord, language)}</small>
                      </span>
                      <em className="offer-from">{readField(offer.from, language)}</em>
                    </span>
                  </span>
                  <span className="go" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band cream">
        <div className="band-head">
          <p className="eyebrow dark">{copy.home.expEyebrow}</p>
          <h2>{copy.home.expTitle}</h2>
          <p>{copy.home.expLead}</p>
        </div>
        <div className="preview-grid">
          {preview.map((category) => (
            <Link key={category.id} to={`/experiencias/${category.id}`} className="preview-card">
              <img src={category.image} alt="" width="900" height="900" loading="lazy" />
              <span>
                <small>{category.order}</small>
                {category.title[language] || category.title.es}
              </span>
            </Link>
          ))}
        </div>
        <Link to="/experiencias" className="text-link">{copy.home.expCta}</Link>
      </section>

      <section className="studio-split">
        <img
          src="/lavin/reception.webp"
          alt="Recepción de Lavin con luz cálida"
          width="1600"
          height="901"
          loading="lazy"
        />
        <div>
          <p className="eyebrow">{copy.home.studioEyebrow}</p>
          <h2>{copy.home.studioTitle}</h2>
          <p>{copy.home.studioLead}</p>
          <Link to="/el-estudio" className="gold-pill">{copy.home.studioCta}</Link>
        </div>
      </section>

      <section className="gift-band">
        <img src="/lavin/room-burgundy.webp" alt="" width="1600" height="900" loading="lazy" />
        <div>
          <p className="eyebrow">{copy.home.giftEyebrow}</p>
          <h2>{copy.home.giftBandTitle}</h2>
          <p>{copy.home.giftBandLead}</p>
          <Link to="/tarjetas-de-regalo" className="gold-pill">{copy.home.giftCta}</Link>
        </div>
      </section>
    </>
  )
}

export default HomePage
