import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useLavinCopy } from '../../lavin/copy'
import { readField } from '../../lavin/siteContent'
import { useSiteContent } from '../../lavin/SiteContentContext'

const ExperienciasPage = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const content = useSiteContent()

  return (
    <>
      <section className="page-hero short">
        <img
          src="/lavin/exp-banner.webp"
          alt="Sala de tratamiento iluminada con lámpara y velas"
          width="1800"
          height="640"
          fetchPriority="high"
        />
        <div className="page-hero-scrim" />
        <div className="page-hero-copy">
          <p className="eyebrow">{copy.experiencias.eyebrow}</p>
          <h1>
            <span>{copy.experiencias.titleA}</span>
            <span className="italic">{copy.experiencias.titleB}</span>
          </h1>
          <p className="hero-lead">{copy.experiencias.lead}</p>
        </div>
      </section>

      <section className="catalog-wrap" style={{ backgroundImage: 'url(/lavin/botanical.webp)' }}>
        <ul className="exp-grid">
          {content.groups.map((category) => (
            <li key={category.id}>
              <Link to={category.href} className="exp-card">
                <img src={category.image} alt="" width="900" height="900" loading="lazy" />
                <span className="exp-copy">
                  <small>{category.order}</small>
                  <strong>{readField(category.title, language)}</strong>
                  <em>{readField(category.card, language)}</em>
                </span>
                <span className="circle-arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default ExperienciasPage
