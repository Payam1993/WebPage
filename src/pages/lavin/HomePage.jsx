import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useLavinCopy } from '../../lavin/copy'
import { readField } from '../../lavin/siteContent'
import { useSiteContent } from '../../lavin/SiteContentContext'
import ReviewPanel from '../../components/ReviewPanel'

const HomePage = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const content = useSiteContent()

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
          <Link className="gold-pill" to="/experiencias">
            {readField(content.home.cta, language)}
            <span aria-hidden="true">→</span>
          </Link>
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

      <section className="gift-band">
        <img src="/lavin/room-burgundy.webp" alt="" width="1600" height="900" loading="lazy" />
        <div className="gift-band-copy">
          <p className="eyebrow">{copy.home.giftEyebrow}</p>
          <h2>{copy.home.giftBandTitle}</h2>
          <p>{copy.home.giftBandLead}</p>
          <Link to="/tarjetas-de-regalo" className="gold-pill">{copy.home.giftCta}</Link>
        </div>
        <ReviewPanel copy={copy} language={language} />
      </section>
    </>
  )
}

export default HomePage
