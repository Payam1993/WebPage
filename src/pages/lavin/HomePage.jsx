import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useBooking } from '../../context/BookingContext'
import { useLavinCopy } from '../../lavin/copy'
import { categories } from '../../lavin/catalog'

const HomePage = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const { openBookingModal } = useBooking()
  const preview = categories.slice(0, 3)

  return (
    <>
      <section className="home-hero">
        <img
          className="home-hero-photo"
          src="/lavin/hero-home.webp"
          alt="Sala de tratamiento de Lavin con bañera, velas y luz cálida"
          width="1672"
          height="941"
          fetchPriority="high"
        />
        <div className="home-hero-scrim" />
        <div className="home-hero-copy">
          <p className="eyebrow">{copy.home.eyebrow}</p>
          <h1>
            <span>{copy.home.titleA}</span>
            <span className="italic">{copy.home.titleB}</span>
          </h1>
          <p className="hero-lead">{copy.home.lead}</p>
          <button type="button" className="gold-pill" onClick={() => openBookingModal()}>
            {copy.home.cta}
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="highlights">
          <p className="highlights-label"><span>{copy.home.highlights}</span></p>
          <ul>
            <li>
              <Link to="/experiencias/rituales-combinados">
                <img src="/lavin/cat-combinados.webp" alt="" width="900" height="900" />
                <span>
                  <strong>{copy.home.ritualTitle}</strong>
                  <em>{copy.home.ritualMeta}</em>
                </span>
                <span className="go" aria-hidden="true">→</span>
              </Link>
            </li>
            <li>
              <Link to="/experiencias/rituales-combinados#para-dos">
                <img src="/lavin/svc-couple-escape.webp" alt="" width="1000" height="1000" />
                <span>
                  <strong>{copy.home.coupleTitle}</strong>
                  <em>{copy.home.coupleMeta}</em>
                </span>
                <span className="go" aria-hidden="true">→</span>
              </Link>
            </li>
            <li>
              <Link to="/tarjetas-de-regalo">
                <span className="gift-mark" aria-hidden="true">L</span>
                <span>
                  <strong>{copy.home.giftTitle}</strong>
                  <em>{copy.home.giftMeta}</em>
                </span>
                <span className="go" aria-hidden="true">→</span>
              </Link>
            </li>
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
