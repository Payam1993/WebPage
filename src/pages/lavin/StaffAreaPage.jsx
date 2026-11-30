import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  clearSiteContent,
  defaultSiteContent,
  fileToImage,
  readSiteContent,
  writeSiteContent,
} from '../../lavin/siteContent'

const languages = [
  { code: 'es', name: 'Español' },
  { code: 'en', name: 'English' },
  { code: 'ca', name: 'Català' },
]

const sections = [
  { id: 'home', label: 'Inicio' },
  { id: 'offers', label: 'Promociones' },
  { id: 'groups', label: 'Grupos' },
  { id: 'pages', label: 'Páginas' },
]

const pageNames = {
  estudio: 'El estudio',
  about: 'Sobre nosotros',
  gifts: 'Tarjetas de regalo',
  club: 'Club Lavin',
}

const Field = ({ label, value, onChange, area = false }) => (
  <label className="staff-field">
    <span>{label}</span>
    {area ? (
      <textarea rows="4" value={value} onChange={(event) => onChange(event.target.value)} />
    ) : (
      <input value={value} onChange={(event) => onChange(event.target.value)} />
    )}
  </label>
)

const Picture = ({ label, src, onChange }) => (
  <label className="staff-picture">
    <img src={src} alt="" />
    <span>{label}</span>
    <input
      type="file"
      accept="image/jpeg,image/png,image/webp"
      onChange={async (event) => {
        const file = event.target.files?.[0]
        event.target.value = ''
        if (!file) return
        onChange(await fileToImage(file))
      }}
    />
  </label>
)

const StaffAreaPage = () => {
  const { user, isLoading } = useAuth()
  const [content, setContent] = useState(readSiteContent)
  const [section, setSection] = useState('home')
  const [language, setLanguage] = useState('es')
  const [saved, setSaved] = useState(false)
  const [pageKey, setPageKey] = useState('estudio')

  const setText = (path, value) => {
    setSaved(false)
    setContent((current) => {
      const next = structuredClone(current)
      const keys = path.split('.')
      let cursor = next
      keys.slice(0, -1).forEach((key) => {
        cursor = cursor[key]
      })
      const last = keys[keys.length - 1]
      if (cursor[last] && typeof cursor[last] === 'object') cursor[last][language] = value
      else cursor[last] = value
      return next
    })
  }

  const textAt = (node, key) => node?.[key]?.[language] || ''

  const updateOffer = (index, patch) => {
    setSaved(false)
    setContent((current) => {
      const next = structuredClone(current)
      next.offers[index] = { ...next.offers[index], ...patch }
      return next
    })
  }

  const updateGroup = (index, patch) => {
    setSaved(false)
    setContent((current) => {
      const next = structuredClone(current)
      next.groups[index] = { ...next.groups[index], ...patch }
      return next
    })
  }

  const moveOffer = (index, direction) => {
    setSaved(false)
    setContent((current) => {
      const next = structuredClone(current)
      const target = index + direction
      if (target < 0 || target >= next.offers.length) return current
      const [item] = next.offers.splice(index, 1)
      next.offers.splice(target, 0, item)
      return next
    })
  }

  const addOffer = () => {
    setSaved(false)
    setContent((current) => ({
      ...current,
      offers: [
        ...current.offers,
        {
          id: `oferta-${Date.now()}`,
          href: '/experiencias',
          image: '/lavin/offer-ritual.webp',
          title: { es: 'Nueva oferta', en: 'New offer', ca: 'Nova oferta' },
          discount: '10%',
          from: { es: 'Desde 0 €', en: 'From 0 €', ca: 'Des de 0 €' },
        },
      ],
    }))
  }

  const removeOffer = (index) => {
    setSaved(false)
    setContent((current) => ({
      ...current,
      offers: current.offers.filter((_, item) => item !== index),
    }))
  }

  const save = () => {
    writeSiteContent(content)
    setSaved(true)
  }

  const reset = () => {
    const fresh = defaultSiteContent()
    clearSiteContent()
    setContent(fresh)
    setSaved(true)
  }

  if (isLoading) {
    return <section className="staff-area"><p>Cargando el acceso…</p></section>
  }

  if (!user) {
    return (
      <section className="staff-area staff-gate">
        <p className="eyebrow dark">Área del personal</p>
        <h1>Gestiona la web</h1>
        <p>Desde aquí se cambian las fotos, los textos y los grupos de la página. Entra con el acceso del personal.</p>
        <Link className="gold-pill dark" to="/staff?next=/area-personal">Entrar</Link>
      </section>
    )
  }

  const page = content.pages[pageKey]

  return (
    <section className="staff-area">
      <header className="staff-area-head">
        <div>
          <p className="eyebrow dark">Área del personal</p>
          <h1>Fotos, textos y grupos</h1>
        </div>
        <div className="staff-area-actions">
          <Link to="/staff/reports">Reservas y calendario</Link>
          <button type="button" onClick={reset}>Restaurar</button>
          <button type="button" className="gold-pill dark" onClick={save}>
            {saved ? 'Guardado' : 'Guardar'}
          </button>
        </div>
      </header>

      <div className="staff-lang">
        {languages.map((item) => (
          <button
            key={item.code}
            type="button"
            className={item.code === language ? 'is-on' : ''}
            onClick={() => setLanguage(item.code)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="staff-layout">
        <nav>
          {sections.map((item) => (
            <button
              key={item.id}
              type="button"
              className={item.id === section ? 'is-on' : ''}
              onClick={() => setSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {section === 'home' && (
          <div className="staff-panel">
            <Picture
              label="Foto de inicio"
              src={content.home.hero}
              onChange={(hero) => setContent((current) => ({ ...current, home: { ...current.home, hero } }))}
            />
            <Field label="Antetítulo" value={textAt(content.home, 'eyebrow')} onChange={(value) => setText('home.eyebrow', value)} />
            <Field label="Título" value={textAt(content.home, 'titleA')} onChange={(value) => setText('home.titleA', value)} />
            <Field label="Título en cursiva" value={textAt(content.home, 'titleB')} onChange={(value) => setText('home.titleB', value)} />
            <Field label="Texto" value={textAt(content.home, 'lead')} onChange={(value) => setText('home.lead', value)} area />
            <Field label="Botón" value={textAt(content.home, 'cta')} onChange={(value) => setText('home.cta', value)} />
          </div>
        )}

        {section === 'offers' && (
          <div className="staff-panel">
            <Field label="Título de la franja" value={content.offersLabel[language] || ''} onChange={(value) => setText('offersLabel', value)} />
            <Field label="Palabra del descuento" value={content.discountWord[language] || ''} onChange={(value) => setText('discountWord', value)} />
            {content.offers.map((offer, index) => (
              <article key={offer.id} className="staff-card">
                <Picture
                  label="Foto"
                  src={offer.image}
                  onChange={(image) => updateOffer(index, { image })}
                />
                <Field label="Nombre" value={offer.title[language] || ''} onChange={(value) => updateOffer(index, { title: { ...offer.title, [language]: value } })} />
                <Field label="Descuento" value={offer.discount} onChange={(discount) => updateOffer(index, { discount })} />
                <Field label="Precio" value={offer.from[language] || ''} onChange={(value) => updateOffer(index, { from: { ...offer.from, [language]: value } })} />
                <Field label="Enlace" value={offer.href} onChange={(href) => updateOffer(index, { href })} />
                <div className="staff-card-actions">
                  <button type="button" onClick={() => moveOffer(index, -1)}>Subir</button>
                  <button type="button" onClick={() => moveOffer(index, 1)}>Bajar</button>
                  <button type="button" onClick={() => removeOffer(index)}>Quitar</button>
                </div>
              </article>
            ))}
            <button type="button" onClick={addOffer}>Añadir oferta</button>
          </div>
        )}

        {section === 'groups' && (
          <div className="staff-panel">
            <p>Estos grupos son las tarjetas de Experiencias.</p>
            {content.groups.map((group, index) => (
              <article key={group.id} className="staff-card">
                <Picture
                  label={group.order}
                  src={group.image}
                  onChange={(image) => updateGroup(index, { image })}
                />
                <Field label="Nombre" value={group.title[language] || ''} onChange={(value) => updateGroup(index, { title: { ...group.title, [language]: value } })} />
                <Field label="Línea" value={group.card[language] || ''} onChange={(value) => updateGroup(index, { card: { ...group.card, [language]: value } })} />
              </article>
            ))}
          </div>
        )}

        {section === 'pages' && (
          <div className="staff-panel">
            <div className="staff-lang">
              {Object.entries(pageNames).map(([key, label]) => (
                <button key={key} type="button" className={key === pageKey ? 'is-on' : ''} onClick={() => setPageKey(key)}>
                  {label}
                </button>
              ))}
            </div>
            <Picture
              label="Foto"
              src={page.image}
              onChange={(image) => setContent((current) => ({
                ...current,
                pages: { ...current.pages, [pageKey]: { ...current.pages[pageKey], image } },
              }))}
            />
            <Field label="Antetítulo" value={textAt(page, 'eyebrow')} onChange={(value) => setText(`pages.${pageKey}.eyebrow`, value)} />
            <Field label="Título" value={textAt(page, 'titleA')} onChange={(value) => setText(`pages.${pageKey}.titleA`, value)} />
            <Field label="Título en cursiva" value={textAt(page, 'titleB')} onChange={(value) => setText(`pages.${pageKey}.titleB`, value)} />
            <Field label="Texto" value={textAt(page, 'lead')} onChange={(value) => setText(`pages.${pageKey}.lead`, value)} area />
          </div>
        )}
      </div>
    </section>
  )
}

export default StaffAreaPage
