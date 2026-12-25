import { useLanguage } from '../../context/LanguageContext'
import { useLavinCopy } from '../../lavin/copy'

const AboutPage = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const about = copy.about

  return (
    <>
      <section className="page-hero about-hero">
        <img
          src="/lavin/about/header.png"
          alt="El equipo de Lavin"
          width="2172"
          height="724"
          fetchPriority="high"
        />
        <div className="page-hero-scrim" />
        <div className="page-hero-copy">
          <p className="eyebrow">{about.eyebrow}</p>
          <h1>
            <span>{about.titleA}</span>
            <span>{about.titleB}</span>
          </h1>
        </div>
      </section>

      <section className="about-page">
        <div className="about-split about-story">
          <article>
            <h2>{about.historyTitle}</h2>
            {about.history.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>
          <article>
            <h2>{about.meaningTitle}</h2>
            {about.meaning.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <figure className="about-hands">
              <img
                src="/lavin/about/hands.png"
                alt={about.handsCaption}
                width="1086"
                height="1448"
                loading="lazy"
              />
              <figcaption>{about.handsCaption}</figcaption>
            </figure>
          </article>
        </div>

        <section className="about-rooms" aria-labelledby="about-rooms-title">
          <div className="about-rooms-head">
            <h2 id="about-rooms-title">{about.roomsTitle}</h2>
            <p>{about.roomsLead}</p>
          </div>
          <div className="about-room-grid">
            {about.rooms.map((room) => (
              <article key={room.id} className="about-room-card">
                <div className="about-room-photo">
                  <img src={room.photo} alt={room.name} width="1024" height="1024" loading="lazy" />
                  <div className="about-room-name">
                    <h3>{room.name}</h3>
                    <p>{room.composer}</p>
                  </div>
                </div>
                <img
                  className="about-room-portrait"
                  src={room.portrait}
                  alt={room.composer}
                  width="161"
                  height="161"
                  loading="lazy"
                />
                <p>{room.text}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="about-split about-close">
          <article>
            <h2>{about.familyTitle}</h2>
            {about.family.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>
          <article>
            <h2>{about.philosophyTitle}</h2>
            {about.philosophy.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <blockquote className="about-quote">
              <p className="about-quote-title">{about.quoteTitle}</p>
              <p>{about.quote}</p>
              <p>{about.quoteClose}</p>
            </blockquote>
          </article>
        </div>
      </section>
    </>
  )
}

export default AboutPage
