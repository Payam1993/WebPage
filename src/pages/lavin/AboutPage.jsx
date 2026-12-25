import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useLavinCopy } from '../../lavin/copy'
import { readField } from '../../lavin/siteContent'
import { useSiteContent } from '../../lavin/SiteContentContext'

const AboutPage = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const page = useSiteContent().pages.about

  return (
    <>
      <section className="page-hero">
        <img
          src={page.image}
          alt="Sala de tratamiento de Lavin"
          width="1600"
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
        </div>
      </section>

      <section className="about-layout">
        <div>
          <p>{readField(page.lead, language)}</p>
          <h2>{copy.about.approach}</h2>
          <p className="approach-title">{copy.about.approachTitle}</p>
          <p>{copy.about.p2}</p>
          <p>{copy.about.p3}</p>
          <p>{copy.about.p4}</p>
          <Link to="/el-estudio/espacio" className="text-link">{copy.about.studioLink}</Link>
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
