export const studio = {
  phoneDisplay: '+34 691 846 476',
  phoneTel: '+34691846476',
  whatsapp: 'https://wa.me/34691846476',
  email: 'lavinmasajebcn@gmail.com',
  address: ['Gran Vía de las Corts Catalanes 649', '08010 Barcelona'],
  maps: 'https://www.google.com/maps/search/?api=1&query=Gran+Via+de+las+Corts+Catalanes+649%2C+08010+Barcelona',
  hours: {
    es: 'Lun – Sáb: 9:00 – 22:00\nDom: 9:00 – 20:00',
    en: 'Mon – Sat: 9:00 – 22:00\nSun: 9:00 – 20:00',
    ca: 'Dl – Ds: 9:00 – 22:00\nDg: 9:00 – 20:00',
  },
}

export function whatsappLink(text) {
  const base = studio.whatsapp
  if (!text) return base
  return `${base}?text=${encodeURIComponent(text)}`
}

export function reserveWhatsapp(language, serviceName) {
  const name = serviceName ? String(serviceName).trim() : ''
  const messages = {
    es: name
      ? `Hola, me gustaría reservar ${name} en Lavin.`
      : 'Hola, me gustaría reservar una experiencia en Lavin.',
    en: name
      ? `Hello, I would like to book ${name} at Lavin.`
      : 'Hello, I would like to book an experience at Lavin.',
    ca: name
      ? `Hola, m'agradaria reservar ${name} a Lavin.`
      : "Hola, m'agradaria reservar una experiència a Lavin.",
  }
  return whatsappLink(messages[language] || messages.es)
}
