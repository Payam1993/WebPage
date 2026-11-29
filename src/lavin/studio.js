export const studio = {
  phoneDisplay: '+34 691 846 476',
  phoneTel: '+34691846476',
  whatsapp: 'https://wa.me/34691846476',
  email: 'confessionbarcelona@gmail.com',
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
