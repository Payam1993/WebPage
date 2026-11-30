import { categories } from './catalog'
import { lavinCopy } from './copy'

const STORAGE_KEY = 'lavin-site-content'

const text = (es, en, ca) => ({ es, en, ca })

export function defaultSiteContent() {
  return {
    home: {
      hero: '/lavin/hero-home.webp',
      eyebrow: text(lavinCopy.es.home.eyebrow, lavinCopy.en.home.eyebrow, lavinCopy.ca.home.eyebrow),
      titleA: text(lavinCopy.es.home.titleA, lavinCopy.en.home.titleA, lavinCopy.ca.home.titleA),
      titleB: text(lavinCopy.es.home.titleB, lavinCopy.en.home.titleB, lavinCopy.ca.home.titleB),
      lead: text(lavinCopy.es.home.lead, lavinCopy.en.home.lead, lavinCopy.ca.home.lead),
      cta: text(lavinCopy.es.home.cta, lavinCopy.en.home.cta, lavinCopy.ca.home.cta),
    },
    offersLabel: text('Promociones', 'Offers', 'Promocions'),
    discountWord: text('Descuento', 'Off', 'Descompte'),
    offers: [
      {
        id: 'rituales',
        href: '/experiencias/rituales-combinados',
        image: '/lavin/offer-ritual.webp',
        title: text('Rituales especiales', 'Special rituals', 'Rituals especials'),
        discount: '25%',
        from: text('Desde 89 €', 'From 89 €', 'Des de 89 €'),
      },
      {
        id: 'pareja',
        href: '/experiencias/rituales-combinados#para-dos',
        image: '/lavin/offer-couple.webp',
        title: text('Experiencias en pareja', 'Experiences for two', 'Experiències en parella'),
        discount: '20%',
        from: text('Desde 119 €', 'From 119 €', 'Des de 119 €'),
      },
      {
        id: 'regalo',
        href: '/tarjetas-de-regalo',
        image: '/lavin/offer-gift.webp',
        title: text('Tarjetas regalo', 'Gift cards', 'Targetes regal'),
        discount: '15%',
        from: text('Desde 85 €', 'From 85 €', 'Des de 85 €'),
      },
    ],
    groups: categories.map((category) => ({
      id: category.id,
      href: `/experiencias/${category.id}`,
      image: category.image,
      order: category.order,
      title: { ...category.title },
      card: { ...category.card },
    })),
    pages: {
      estudio: {
        image: '/lavin/hero-estudio.webp',
        eyebrow: text(lavinCopy.es.estudio.eyebrow, lavinCopy.en.estudio.eyebrow, lavinCopy.ca.estudio.eyebrow),
        titleA: text(lavinCopy.es.estudio.titleA, lavinCopy.en.estudio.titleA, lavinCopy.ca.estudio.titleA),
        titleB: text(lavinCopy.es.estudio.titleB, lavinCopy.en.estudio.titleB, lavinCopy.ca.estudio.titleB),
        lead: text(lavinCopy.es.estudio.lead, lavinCopy.en.estudio.lead, lavinCopy.ca.estudio.lead),
      },
      about: {
        image: '/lavin/room-burgundy.webp',
        eyebrow: text(lavinCopy.es.about.eyebrow, lavinCopy.en.about.eyebrow, lavinCopy.ca.about.eyebrow),
        titleA: text(lavinCopy.es.about.titleA, lavinCopy.en.about.titleA, lavinCopy.ca.about.titleA),
        titleB: text(lavinCopy.es.about.titleB, lavinCopy.en.about.titleB, lavinCopy.ca.about.titleB),
        lead: text(lavinCopy.es.about.p1, lavinCopy.en.about.p1, lavinCopy.ca.about.p1),
      },
      gifts: {
        image: '/lavin/cat-grupo.webp',
        eyebrow: text(lavinCopy.es.gifts.eyebrow, lavinCopy.en.gifts.eyebrow, lavinCopy.ca.gifts.eyebrow),
        titleA: text(lavinCopy.es.gifts.titleA, lavinCopy.en.gifts.titleA, lavinCopy.ca.gifts.titleA),
        titleB: text(lavinCopy.es.gifts.titleB, lavinCopy.en.gifts.titleB, lavinCopy.ca.gifts.titleB),
        lead: text(lavinCopy.es.gifts.lead, lavinCopy.en.gifts.lead, lavinCopy.ca.gifts.lead),
      },
      club: {
        image: '/lavin/room-lounge.webp',
        eyebrow: text(lavinCopy.es.club.eyebrow, lavinCopy.en.club.eyebrow, lavinCopy.ca.club.eyebrow),
        titleA: text(lavinCopy.es.club.titleA, lavinCopy.en.club.titleA, lavinCopy.ca.club.titleA),
        titleB: text(lavinCopy.es.club.titleB, lavinCopy.en.club.titleB, lavinCopy.ca.club.titleB),
        lead: text(lavinCopy.es.club.lead, lavinCopy.en.club.lead, lavinCopy.ca.club.lead),
      },
    },
  }
}

function mergeText(base, extra) {
  if (!extra || typeof extra !== 'object') return base
  return { ...base, ...extra }
}

export function mergeSiteContent(saved) {
  const base = defaultSiteContent()
  if (!saved || typeof saved !== 'object') return base
  return {
    home: {
      ...base.home,
      ...(saved.home || {}),
      eyebrow: mergeText(base.home.eyebrow, saved.home?.eyebrow),
      titleA: mergeText(base.home.titleA, saved.home?.titleA),
      titleB: mergeText(base.home.titleB, saved.home?.titleB),
      lead: mergeText(base.home.lead, saved.home?.lead),
      cta: mergeText(base.home.cta, saved.home?.cta),
    },
    offersLabel: mergeText(base.offersLabel, saved.offersLabel),
    discountWord: mergeText(base.discountWord, saved.discountWord),
    offers: Array.isArray(saved.offers) && saved.offers.length
      ? saved.offers.map((offer, index) => {
        const fallback = base.offers[index] || base.offers[0]
        return {
          ...fallback,
          ...offer,
          title: mergeText(fallback.title, offer.title),
          from: mergeText(fallback.from, offer.from),
        }
      })
      : base.offers,
    groups: base.groups.map((group) => {
      const extra = (saved.groups || []).find((item) => item.id === group.id)
      if (!extra) return group
      return {
        ...group,
        ...extra,
        title: mergeText(group.title, extra.title),
        card: mergeText(group.card, extra.card),
      }
    }),
    pages: Object.fromEntries(Object.entries(base.pages).map(([key, page]) => {
      const extra = saved.pages?.[key]
      if (!extra) return [key, page]
      return [key, {
        ...page,
        ...extra,
        eyebrow: mergeText(page.eyebrow, extra.eyebrow),
        titleA: mergeText(page.titleA, extra.titleA),
        titleB: mergeText(page.titleB, extra.titleB),
        lead: mergeText(page.lead, extra.lead),
      }]
    })),
  }
}

export function readSiteContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultSiteContent()
    return mergeSiteContent(JSON.parse(raw))
  } catch {
    return defaultSiteContent()
  }
}

export function writeSiteContent(content) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(content))
  window.dispatchEvent(new Event('lavin-content'))
}

export function clearSiteContent() {
  localStorage.removeItem(STORAGE_KEY)
  window.dispatchEvent(new Event('lavin-content'))
}

export function readField(value, language) {
  if (!value) return ''
  if (typeof value === 'string') return value
  return value[language] || value.es || ''
}

export function fileToImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => {
      const max = 1600
      const scale = Math.min(1, max / image.width, max / image.height)
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(image.width * scale))
      canvas.height = Math.max(1, Math.round(image.height * scale))
      const context = canvas.getContext('2d')
      context.drawImage(image, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/jpeg', 0.9))
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('No se pudo leer la imagen'))
    }
    image.src = url
  })
}
