import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useLavinCopy } from '../../lavin/copy'

const AboutPage = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)

  return (
    <>
      <section className="page-hero">
        <img
          src="/lavin/room-burgundy.webp"
          alt="Sala de tratamiento de Lavin"
          width="1600"
          height="900"
          fetchPriority="high"
        />
        <div className="page-hero-scrim" />
        <div className="page-hero-copy">
          <p className="eyebrow">{copy.about.eyebrow}</p>
          <h1>
            <span>{copy.about.titleA}</span>
            <span className="italic">{copy.about.titleB}</span>
          </h1>
        </div>
      </section>

      <section className="about-layout">
        <div>
          <p>{copy.about.p1}</p>
          <h2>{copy.about.approach}</h2>
          <p className="approach-title">{copy.about.approachTitle}</p>
          <p>{copy.about.p2}</p>
          <p>{copy.about.p3}</p>
          <p>{copy.about.p4}</p>
          <Link to="/el-estudio" className="text-link">{copy.about.studioLink}</Link>
        </div>
        <figure>
          <img
            src="/lavin/about-visit.webp"
            alt={copy.about.caption}
            width="1086"
            height="1448"
            loading="lazy"
          />
          <figcaption>{copy.about.caption}</figcaption>
        </figure>
      </section>
    </>
  )
}

export default AboutPage
