import { useLanguage } from '../../context/LanguageContext'
import { useLavinCopy } from '../../lavin/copy'
import { pick, rooms } from '../../lavin/catalog'
import { studio } from '../../lavin/studio'

const gallery = [
  { src: '/lavin/room-rozhin.webp', alt: 'Cabina Rozhin' },
  { src: '/lavin/room-agrin.webp', alt: 'Cabina Agrin' },
  { src: '/lavin/room-shevin.webp', alt: 'Cabina Shevin' },
  { src: '/lavin/room-lounge.webp', alt: 'Lounge de Lavin' },
  { src: '/lavin/room-nehin.webp', alt: 'Cabina Nehin' },
  { src: '/lavin/room-reception.webp', alt: 'Recepción de Lavin' },
  { src: '/lavin/room-burgundy.webp', alt: 'Sala de tratamiento en tonos granate' },
  { src: '/lavin/hero-home.webp', alt: 'Sala con bañera y velas' },
  { src: '/lavin/hero-estudio.webp', alt: 'Pared de la recepción con espejo y faroles' },
]

const EstudioPage = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const upper = rooms.filter((room) => room.floor === 'upper')
  const lower = rooms.filter((room) => room.floor === 'lower')

  const renderRoom = (room) => (
    <article key={room.id} className="room-card">
      <img src={room.image} alt={room.name} width="1200" height="1200" loading="lazy" />
      <div>
        <h3>{room.name}</h3>
        <p className="treatment-sub">{pick(room.kicker, language)}</p>
        <p>{pick(room.description, language)}</p>
      </div>
    </article>
  )

  return (
    <>
      <section className="page-hero">
        <img
          src="/lavin/reception.webp"
          alt="Recepción de Lavin"
          width="1600"
          height="901"
          fetchPriority="high"
        />
        <div className="page-hero-scrim" />
        <div className="page-hero-copy">
          <p className="eyebrow">{copy.estudio.eyebrow}</p>
          <h1>
            <span>{copy.estudio.titleA}</span>
            <span className="italic">{copy.estudio.titleB}</span>
          </h1>
          <p className="hero-lead">{copy.estudio.lead}</p>
          <a className="gold-pill" href={studio.maps} target="_blank" rel="noopener noreferrer">
            {copy.estudio.directions}
          </a>
        </div>
      </section>

      <section className="rooms">
        <header className="floor-head">
          <h2>{copy.estudio.upper}</h2>
          <p>{copy.estudio.upperLead}</p>
        </header>
        <div className="room-grid">{upper.map(renderRoom)}</div>

        <header className="floor-head">
          <h2>{copy.estudio.lower}</h2>
          <p>{copy.estudio.lowerLead}</p>
        </header>
        <div className="room-grid">{lower.map(renderRoom)}</div>
      </section>

      <section className="gallery-block">
        <h2>{copy.estudio.gallery}</h2>
        <ul>
          {gallery.map((item) => (
            <li key={item.src}>
              <img src={item.src} alt={item.alt} loading="lazy" />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default EstudioPage
