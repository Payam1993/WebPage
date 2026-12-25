import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useLavinCopy } from '../../lavin/copy'
import { pick, rooms } from '../../lavin/catalog'

const photos = {
  rozhin: ['/lavin/espacio/rozhin-1.jpg', '/lavin/espacio/rozhin-2.jpg'],
  agrin: ['/lavin/espacio/agrin-1.jpg', '/lavin/espacio/agrin-2.jpg'],
  shevin: ['/lavin/espacio/shevin-1.jpg', '/lavin/espacio/shevin-2.jpg'],
  lounge: ['/lavin/espacio/lounge-1.jpg', '/lavin/espacio/lounge-2.jpg'],
  nehin: ['/lavin/espacio/nehin-1.jpg', '/lavin/espacio/nehin-2.jpg'],
  reception: ['/lavin/espacio/recepcion-1.jpg', '/lavin/espacio/recepcion-2.jpg'],
}

const EspacioPage = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const upper = rooms.filter((room) => room.floor === 'upper')
  const lower = rooms.filter((room) => room.floor === 'lower')

  return (
    <>
      <section className="page-hero short">
        <img
          src="/lavin/espacio/recepcion-2.jpg"
          alt="Recepción de Lavin"
          width="1024"
          height="1024"
          fetchPriority="high"
        />
        <div className="page-hero-scrim" />
        <div className="page-hero-copy">
          <p className="eyebrow">{copy.estudio.eyebrow}</p>
          <h1>{copy.nav.space}</h1>
          <p className="hero-lead">{copy.estudio.lead}</p>
        </div>
      </section>

      <section className="space-page">
        <p className="back-row">
          <Link to="/el-estudio">{copy.nav.estudio}</Link>
        </p>

        <SpaceFloor title={copy.estudio.upper} lead={copy.estudio.upperLead} items={upper} language={language} />
        <SpaceFloor title={copy.estudio.lower} lead={copy.estudio.lowerLead} items={lower} language={language} />
      </section>
    </>
  )
}

const SpaceFloor = ({ title, lead, items, language }) => (
  <div className="space-floor">
    <div className="floor-head">
      <h2>{title}</h2>
      <p>{lead}</p>
    </div>
    {items.map((room) => (
      <article key={room.id} className="space-room" id={room.id}>
        <div className="space-room-copy">
          <h3>{room.name}</h3>
          <p className="space-kicker">{pick(room.kicker, language)}</p>
          <p>{pick(room.description, language)}</p>
        </div>
        <div className={`space-photos${photos[room.id].length === 1 ? ' is-single' : ''}`}>
          {photos[room.id].map((src) => (
            <img key={src} src={src} alt={room.name} width="1024" height="1024" loading="lazy" />
          ))}
        </div>
      </article>
    ))}
  </div>
)

export default EspacioPage
