import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { useLavinCopy } from '../lavin/copy'

const languages = [
  { code: 'es', name: 'Español' },
  { code: 'en', name: 'English' },
  { code: 'ca', name: 'Català' },
]

const Navbar = () => {
  const { language, changeLanguage } = useLanguage()
  const copy = useLavinCopy(language)
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)
  const menuId = useId()

  const links = [
    { to: '/', label: copy.nav.home, end: true },
    { to: '/experiencias', label: copy.nav.experiencias },
    {
      to: '/el-estudio',
      label: copy.nav.estudio,
      children: [
        { to: '/el-estudio#filosofia', label: copy.nav.philosophy },
        { to: '/el-estudio#espacio', label: copy.nav.space },
      ],
    },
    { to: '/sobre-nosotros', label: copy.nav.about },
    { to: '/tarjetas-de-regalo', label: copy.nav.gifts },
    { to: '/club-lavin', label: copy.nav.club },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setLangOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    const panel = menuRef.current
    const focusable = [
      toggleRef.current,
      ...(panel?.querySelectorAll('a, button') ?? []),
    ].filter(Boolean)
    toggleRef.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
      if (event.key !== 'Tab' || !focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.classList.add('lavin-menu-open')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('lavin-menu-open')
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [open])

  return (
    <header className={`site-header ${scrolled || open ? 'is-solid' : ''}`}>
      <div className="site-header-bar">
        <Link to="/" className="site-logo" aria-label="Lavin, inicio">
          <img src="/lavin/logo.png" alt="" width="720" height="220" />
        </Link>

        <nav className="site-nav" aria-label="Principal">
          {links.map((link) => (
            link.children ? (
              <div key={link.to} className="nav-drop">
                <NavLink
                  to={link.to}
                  className={({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`}
                  aria-haspopup="true"
                >
                  {link.label}
                </NavLink>
                <div className="nav-drop-menu">
                  {link.children.map((child) => (
                    <Link key={child.to} to={child.to}>{child.label}</Link>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            )
          ))}
        </nav>

        <div className="site-tools">
          <div className="lang-wrap">
            <button
              type="button"
              className="lang-button"
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              aria-label={copy.nav.language}
              onClick={() => setLangOpen((value) => !value)}
            >
              <span className="lang-flag" aria-hidden="true">
                {language === 'en' ? 'EN' : language === 'ca' ? 'CA' : 'ES'}
              </span>
              <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
            {langOpen && (
              <ul className="lang-menu" role="listbox" aria-label={copy.nav.language}>
                {languages.map((item) => (
                  <li key={item.code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={language === item.code}
                      className={language === item.code ? 'is-active' : ''}
                      onClick={() => {
                        changeLanguage(item.code)
                        setLangOpen(false)
                      }}
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            ref={toggleRef}
            type="button"
            className={`menu-button${open ? ' is-open' : ''}`}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? copy.nav.close : copy.nav.menu}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-panel" id={menuId} ref={menuRef} role="dialog" aria-modal="true" aria-label={copy.nav.menu}>
          <nav>
            {links.map((link) => (
              <div key={link.to} className="mobile-link">
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => (isActive ? 'is-active' : undefined)}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
                {link.children && (
                  <div className="mobile-subs">
                    {link.children.map((child) => (
                      <Link key={child.to} className="nav-sub" to={child.to} onClick={() => setOpen(false)}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="mobile-foot">
            <div className="mobile-langs" role="group" aria-label={copy.nav.language}>
              {languages.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  className={language === item.code ? 'is-active' : ''}
                  aria-pressed={language === item.code}
                  aria-label={item.name}
                  onClick={() => changeLanguage(item.code)}
                >
                  {item.code.toUpperCase()}
                </button>
              ))}
            </div>
            <Link to="/experiencias" className="gold-pill mobile-book" onClick={() => setOpen(false)}>
              {copy.home.cta}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
