import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { useLavinCopy } from '../lavin/copy'
import { studio } from '../lavin/studio'

const Footer = () => {
  const { language } = useLanguage()
  const copy = useLavinCopy(language)
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link to="/" className="footer-logo" aria-label="Lavin">
            <img src="/lavin/logo.png" alt="" width="720" height="220" />
          </Link>
          <p className="footer-tagline">{copy.footer.tagline}</p>
        </div>

        <div>
          <h2>{copy.footer.visit}</h2>
          <address>
            <a className="footer-address" href={studio.maps} target="_blank" rel="noopener noreferrer">
              {studio.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </a>
            <a href={studio.maps} target="_blank" rel="noopener noreferrer">
              {copy.contact.directions}
            </a>
            <a href={`tel:${studio.phoneTel}`}>{studio.phoneDisplay}</a>
            <a href={`mailto:${studio.email}`}>{studio.email}</a>
            <a href={studio.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <span className="footer-hours">{studio.hours[language] || studio.hours.es}</span>
          </address>
        </div>

        <div>
          <h2>{copy.footer.explore}</h2>
          <ul>
            <li><Link to="/experiencias">{copy.nav.experiencias}</Link></li>
            <li><Link to="/el-estudio">{copy.nav.estudio}</Link></li>
            <li><Link to="/sobre-nosotros">{copy.nav.about}</Link></li>
            <li><Link to="/tarjetas-de-regalo">{copy.nav.gifts}</Link></li>
            <li><Link to="/club-lavin">{copy.nav.club}</Link></li>
          </ul>
        </div>

        <div>
          <h2>{copy.footer.studio}</h2>
          <ul>
            <li><Link to="/contacto">{copy.footer.contact}</Link></li>
            <li><Link to="/work-with-us">{copy.footer.work}</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-base">
        <p>© {year} Lavin. {copy.footer.rights}</p>
        <a href="#top">{copy.footer.top}</a>
      </div>
    </footer>
  )
}

export default Footer
