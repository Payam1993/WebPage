import { useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useLavinCopy } from '../../lavin/copy'
import { readField } from '../../lavin/siteContent'
import { useSiteContent } from '../../lavin/SiteContentContext'

const EstudioPage = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const page = useSiteContent().pages.estudio
  const location = useLocation()

  useEffect(() => {
    const id = location.hash.replace('#', '')
    if (!id || id === 'espacio') return undefined
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' })
    }, 60)
    return () => window.clearTimeout(timer)
  }, [location.hash])

  if (location.hash === '#espacio') {
    return <Navigate to="/el-estudio/espacio" replace />
  }

  return (
    <>
      <section id="espacio" className="page-hero studio-space">
        <img
          src={page.image}
          alt="Pared de la recepción de Lavin, con espejo y faroles"
          width="1600"
          height="700"
          fetchPriority="high"
        />
        <div className="page-hero-scrim" />
        <div className="page-hero-copy">
          <p className="eyebrow">{readField(page.eyebrow, language)}</p>
          <h1>
            <span>{readField(page.titleA, language)}</span>
            <span className="italic">{readField(page.titleB, language)}</span>
          </h1>
          <p className="hero-lead">{readField(page.lead, language)}</p>
        </div>
      </section>

      <section id="filosofia" className="philosophy">
        <div className="philosophy-label">
          <p className="eyebrow dark">{copy.estudio.philosophy}</p>
          <h2>{copy.estudio.philosophyTitle}</h2>
        </div>
        <div className="philosophy-copy">
          <p><strong>{copy.estudio.philosophyLead}</strong></p>
          <p>{copy.estudio.philosophyP1}</p>
          <p>{copy.estudio.philosophyP2}</p>
          <p>{copy.estudio.philosophyP3}</p>
          <p><strong>{copy.estudio.philosophyClose}</strong></p>
        </div>
      </section>
    </>
  )
}

export default EstudioPage
