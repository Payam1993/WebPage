const text = (es, en, ca) => ({ es, en, ca })

export const categories = [
  {
    id: 'masajes-individuales',
    order: '01',
    image: '/lavin/cat-masajes.webp',
    hero: '/lavin/hero-masajes.webp',
    heroWidth: 993,
    heroHeight: 309,
    title: text('Masajes individuales', 'Individual massages', 'Massatges individuals'),
    card: text(
      'Para liberar tensiones, descansar y recuperar el equilibrio.',
      'To release tension, rest and restore balance.',
      'Per alliberar tensions, descansar i recuperar l’equilibri.'
    ),
    eyebrow: text('Nuestras experiencias', 'Our experiences', 'Les nostres experiències'),
    intro: text(
      'Masajes personalizados para liberar tensiones, descansar y recuperar el equilibrio.',
      'Personal massages to release tension, rest and restore balance.',
      'Massatges personalitzats per alliberar tensions, descansar i recuperar l’equilibri.'
    ),
  },
  {
    id: 'masajes-pareja',
    order: '02',
    image: '/lavin/svc-couple-escape.webp',
    hero: '/lavin/room-rozhin.webp',
    heroWidth: 1200,
    heroHeight: 1200,
    title: text('Masajes en pareja', 'Couples massages', 'Massatges en parella'),
    card: text(
      'Dos masajes simultáneos y un momento compartido.',
      'Two massages at the same time, shared in one room.',
      'Dos massatges simultanis i un moment compartit.'
    ),
    eyebrow: text('Nuestras experiencias', 'Our experiences', 'Les nostres experiències'),
    intro: text(
      'Dos personas, dos masajes simultáneos y un momento de bienestar compartido. El precio es por pareja.',
      'Two people, two massages at the same time, and a shared pause. The price is per couple.',
      'Dues persones, dos massatges simultanis i un moment de benestar compartit. El preu és per parella.'
    ),
  },
  {
    id: 'rituales-individuales',
    order: '03',
    image: '/lavin/cat-combinados.webp',
    hero: '/lavin/exp-banner.webp',
    heroWidth: 1800,
    heroHeight: 640,
    title: text('Rituales y experiencias individuales', 'Individual rituals and experiences', 'Rituals i experiències individuals'),
    card: text(
      'Masaje, baño aromático y cuidado facial.',
      'Massage, an aromatic bath and facial care.',
      'Massatge, bany aromàtic i cura facial.'
    ),
    eyebrow: text('Nuestras experiencias', 'Our experiences', 'Les nostres experiències'),
    intro: text(
      'Combinaciones de masaje, baño aromático y cuidado facial.',
      'Combinations of massage, an aromatic bath and facial care.',
      'Combinacions de massatge, bany aromàtic i cura facial.'
    ),
    aromas: true,
  },
  {
    id: 'rituales-pareja',
    order: '04',
    image: '/lavin/svc-romantic.webp',
    hero: '/lavin/svc-romantic.webp',
    heroWidth: 1000,
    heroHeight: 1000,
    title: text('Rituales y experiencias en pareja', 'Couples rituals and experiences', 'Rituals i experiències en parella'),
    card: text(
      'Experiencias privadas para compartir.',
      'Private experiences to share.',
      'Experiències privades per compartir.'
    ),
    eyebrow: text('Nuestras experiencias', 'Our experiences', 'Les nostres experiències'),
    intro: text(
      'Experiencias privadas para compartir y celebrar la conexión. El precio es por pareja.',
      'Private experiences to share and mark time together. The price is per couple.',
      'Experiències privades per compartir i celebrar la connexió. El preu és per parella.'
    ),
    aromas: true,
  },
  {
    id: 'faciales-corporales',
    order: '05',
    image: '/lavin/cat-faciales.webp',
    hero: '/lavin/hero-faciales.webp',
    heroWidth: 1669,
    heroHeight: 585,
    title: text('Tratamientos faciales y corporales', 'Facial and body treatments', 'Tractaments facials i corporals'),
    card: text(
      'Cuidado de la piel y tratamientos manuales.',
      'Skin care and specialized manual treatments.',
      'Cura de la pell i tractaments manuals.'
    ),
    eyebrow: text('Nuestras experiencias', 'Our experiences', 'Les nostres experiències'),
    intro: text(
      'Cuidado de la piel, renovación corporal y tratamientos manuales especializados.',
      'Skin care, body renewal and specialized manual treatments.',
      'Cura de la pell, renovació corporal i tractaments manuals especialitzats.'
    ),
    disclaimer: text(
      'Los resultados de los tratamientos corporales especializados varían según la persona. No se garantiza pérdida de grasa, reducción permanente de medidas ni eliminación de la celulitis.',
      'Results of the specialized body treatments vary from person to person. Fat loss, a permanent change in measurements, and the removal of cellulite are not guaranteed.',
      'Els resultats dels tractaments corporals especialitzats varien segons la persona. No es garanteix pèrdua de greix, reducció permanent de mesures ni eliminació de la cel·lulitis.'
    ),
  },
  {
    id: 'celebraciones',
    order: '06',
    image: '/lavin/cat-grupo.webp',
    hero: '/lavin/cat-grupo.webp',
    heroWidth: 900,
    heroHeight: 900,
    title: text('Celebraciones y experiencias en grupo', 'Celebrations and group experiences', 'Celebracions i experiències en grup'),
    card: text(
      'Momentos especiales para compartir.',
      'Special moments to share.',
      'Moments especials per compartir.'
    ),
    eyebrow: text('Nuestras experiencias', 'Our experiences', 'Les nostres experiències'),
    intro: text(
      'Momentos especiales, detalles personalizados y experiencias para compartir. El precio de pareja es por pareja; el de grupo, por persona.',
      'Special moments, personal details and experiences to share. A couple price is per couple; a group price is per person.',
      'Moments especials, detalls personalitzats i experiències per compartir. El preu de parella és per parella; el de grup, per persona.'
    ),
    note: text(
      'Las celebraciones pueden personalizarse con flores, tarjetas, decoración especial y otros detalles, sujetos a suplemento.',
      'Celebrations can be personalized with flowers, cards, special decoration and other details, subject to a supplement.',
      'Les celebracions es poden personalitzar amb flors, targetes, decoració especial i altres detalls, subjectes a suplement.'
    ),
  },
]

export const legacyCategories = {
  masajes: '/experiencias/masajes-individuales',
  'rituales-faciales': '/experiencias/faciales-corporales',
  'rituales-combinados': '/experiencias/rituales-individuales',
  'tratamientos-corporales': '/experiencias/faciales-corporales',
  complementos: '/experiencias',
}

const price = (minutes, amount, pack) => ({ minutes, amount, pack: pack || null })

export const services = [
  {
    id: 'lavin-relax',
    category: 'masajes-individuales',
    section: 'individual',
    image: '/lavin/svc-relax.webp',
    name: 'LAVIN Relax',
    subtitle: text('Masaje relajante', 'Relaxing massage', 'Massatge relaxant'),
    description: text(
      'Un masaje suave y envolvente que combina movimientos fluidos y aceites para liberar tensiones, reducir el estrés y disfrutar de una profunda sensación de calma.',
      'A soft, enveloping massage of fluid movements and oils, for ease, calm and a quiet pause.',
      'Un massatge suau i envolvent que combina moviments fluids i olis per alliberar tensions i gaudir d’una sensació de calma.'
    ),
    prices: [price(30, 42), price(60, 75), price(90, 90)],
  },
  {
    id: 'lavin-release',
    category: 'masajes-individuales',
    section: 'individual',
    image: '/lavin/svc-release.webp',
    name: 'LAVIN Release',
    subtitle: text('Masaje descontracturante', 'Tension-release massage', 'Massatge descontracturant'),
    description: text(
      'Un masaje específico con presión adaptada para trabajar las zonas de tensión muscular, especialmente espalda, cuello y hombros.',
      'A focused massage with pressure adapted to areas of muscle tension, especially the back, neck and shoulders.',
      'Un massatge específic amb pressió adaptada per treballar les zones de tensió muscular, especialment esquena, coll i espatlles.'
    ),
    prices: [price(30, 45), price(60, 80), price(90, 95)],
  },
  {
    id: 'deep-tissue-intense',
    category: 'masajes-individuales',
    section: 'individual',
    image: '/lavin/svc-deep.webp',
    name: 'Deep Tissue Intense',
    subtitle: text('Masaje de tejido profundo', 'Deep tissue massage', 'Massatge de teixit profund'),
    description: text(
      'Técnicas manuales y presiones intensas adaptadas a cada persona para trabajar la tensión muscular y favorecer una mayor sensación de movilidad.',
      'Manual techniques and firm pressure adapted to each person, for muscle tension and a freer feeling of movement.',
      'Tècniques manuals i pressions intenses adaptades a cada persona per treballar la tensió muscular i afavorir una major sensació de mobilitat.'
    ),
    prices: [price(30, 45), price(60, 80), price(90, 95)],
  },
  {
    id: 'aroma-serenity',
    category: 'masajes-individuales',
    section: 'individual',
    image: '/lavin/svc-aroma.webp',
    name: 'Aroma Serenity',
    subtitle: text('Masaje con aromaterapia', 'Aromatherapy massage', 'Massatge amb aromateràpia'),
    description: text(
      'Una experiencia sensorial que combina masaje relajante y aceites esenciales para favorecer la desconexión y el bienestar.',
      'A sensory experience combining a relaxing massage and essential oils, for a pause and a feeling of well-being.',
      'Una experiència sensorial que combina massatge relaxant i olis essencials per afavorir la desconnexió i el benestar.'
    ),
    prices: [price(60, 80), price(90, 95)],
  },
  {
    id: 'lavin-hot-stone',
    category: 'masajes-individuales',
    section: 'individual',
    image: '/lavin/svc-stones.webp',
    name: 'LAVIN Hot Stone',
    subtitle: text('Masaje con piedras calientes', 'Hot stone massage', 'Massatge amb pedres calentes'),
    description: text(
      'El calor de las piedras y los movimientos envolventes crean una experiencia reconfortante que invita a relajar el cuerpo y desconectar.',
      'The warmth of the stones and enveloping movements create a comforting experience that invites the body to relax.',
      'La calor de les pedres i els moviments envolvents creen una experiència reconfortant que convida a relaxar el cos i desconnectar.'
    ),
    prices: [price(30, 45), price(60, 70)],
  },
  {
    id: 'four-hands-symphony',
    category: 'masajes-individuales',
    section: 'individual',
    image: '/lavin/svc-four.webp',
    name: 'Four Hands Symphony',
    subtitle: text('Masaje a cuatro manos', 'Four-hands massage', 'Massatge a quatre mans'),
    description: text(
      'Una experiencia exclusiva en la que dos terapeutas trabajan de forma coordinada para crear un masaje envolvente y armonioso.',
      'Two therapists work in coordination to create an enveloping, harmonious massage.',
      'Una experiència exclusiva en què dues terapeutes treballen de forma coordinada per crear un massatge envolvent i harmoniós.'
    ),
    prices: [price(60, 110), price(90, 145)],
  },
  {
    id: 'back-neck-shoulders',
    category: 'masajes-individuales',
    section: 'individual',
    image: '/lavin/svc-back.webp',
    name: 'Back, Neck & Shoulder Release',
    subtitle: text('Espalda, cuello y hombros', 'Back, neck and shoulders', 'Esquena, coll i espatlles'),
    description: text(
      'Un masaje focalizado para aliviar la sensación de sobrecarga y relajar las zonas que más sufren el estrés diario.',
      'A focused massage for the feeling of overload, and for the areas that carry the day.',
      'Un massatge focalitzat per alleujar la sensació de sobrecàrrega i relaxar les zones que més noten l’estrès diari.'
    ),
    prices: [price(30, 40), price(45, 50)],
  },
  {
    id: 'sole-harmony',
    category: 'masajes-individuales',
    section: 'individual',
    image: '/lavin/botanical.webp',
    name: 'Sole Harmony',
    subtitle: text('Pies y piernas', 'Feet and legs', 'Peus i cames'),
    description: text(
      'Masaje dedicado a pies y piernas para disfrutar de descanso y una agradable sensación de ligereza.',
      'A massage for the feet and legs, for rest and a pleasant feeling of lightness.',
      'Massatge dedicat a peus i cames per gaudir de descans i una agradable sensació de lleugeresa.'
    ),
    prices: [price(45, 55), price(60, 60)],
  },
  {
    id: 'couple-relax',
    category: 'masajes-pareja',
    section: 'couple',
    image: '/lavin/svc-relax.webp',
    name: 'LAVIN Couple Relax',
    subtitle: text('Relajante para dos', 'Relaxing massage for two', 'Relaxant per a dos'),
    description: text(
      'Dos masajes relajantes simultáneos en un ambiente íntimo y tranquilo.',
      'Two relaxing massages at the same time, in a quiet and private room.',
      'Dos massatges relaxants simultanis en un ambient íntim i tranquil.'
    ),
    prices: [price(60, 120), price(90, 150)],
    perCouple: true,
  },
  {
    id: 'hot-stone-for-two',
    category: 'masajes-pareja',
    section: 'couple',
    image: '/lavin/svc-stones.webp',
    name: 'LAVIN Hot Stone for Two',
    subtitle: text('Piedras calientes para dos', 'Hot stones for two', 'Pedres calentes per a dos'),
    description: text(
      'Masaje simultáneo con piedras calientes para compartir una experiencia reconfortante.',
      'A simultaneous hot stone massage, shared as one comforting experience.',
      'Massatge simultani amb pedres calentes per compartir una experiència reconfortant.'
    ),
    prices: [price(30, 80), price(60, 120)],
    perCouple: true,
  },
  {
    id: 'cranial-bliss-two',
    category: 'masajes-pareja',
    section: 'couple',
    image: '/lavin/svc-cranial.webp',
    name: 'Cranial Bliss for Two',
    subtitle: text('Facial y Gua Sha para dos', 'Facial and gua sha for two', 'Facial i Gua Sha per a dos'),
    description: text(
      'Masaje facial, de cuello y ritual Gua Sha para dos personas.',
      'A facial and neck massage with a gua sha ritual, for two people.',
      'Massatge facial, de coll i ritual Gua Sha per a dues persones.'
    ),
    prices: [price(45, 90)],
    perCouple: true,
  },
  {
    id: 'cranial-bliss',
    category: 'faciales-corporales',
    section: 'facial',
    image: '/lavin/svc-cranial.webp',
    name: 'Cranial Bliss',
    subtitle: text('Ritual facial Gua Sha', 'Gua sha facial ritual', 'Ritual facial Gua Sha'),
    description: text(
      'Limpieza suave, toalla caliente, masaje de rostro, cuello y escote, piedra Gua Sha y mascarilla hidratante.',
      'A gentle cleanse, warm towel, massage of the face, neck and décolleté, gua sha stone and a hydrating mask.',
      'Neteja suau, tovallola calenta, massatge de rostre, coll i escot, pedra Gua Sha i màscara hidratant.'
    ),
    prices: [price(45, 50)],
  },
  {
    id: 'express-glow',
    category: 'faciales-corporales',
    section: 'facial',
    image: '/lavin/svc-express.webp',
    name: 'LAVIN Express Glow',
    subtitle: text('Limpieza facial exprés', 'Express facial cleanse', 'Neteja facial exprés'),
    description: text(
      'Limpieza e hidratación con HydraFacial, masaje facial y fototerapia LED para una piel fresca, luminosa y revitalizada.',
      'Cleanse and hydration with HydraFacial, facial massage and LED light, for skin that feels fresh and luminous.',
      'Neteja i hidratació amb HydraFacial, massatge facial i fototeràpia LED per a una pell fresca, lluminosa i revitalitzada.'
    ),
    prices: [price(30, 45)],
  },
  {
    id: 'deep-cleanse',
    category: 'faciales-corporales',
    section: 'facial',
    image: '/lavin/svc-cleanse.webp',
    name: 'LAVIN Deep Cleanse',
    subtitle: text('Tratamiento facial profundo', 'Deep facial treatment', 'Tractament facial profund'),
    description: text(
      'Tratamiento completo con higiene, exfoliación, limpieza de poros, mascarilla, fototerapia y masaje facial adaptado a la piel.',
      'A full treatment with cleansing, exfoliation, pore cleaning, a mask, light therapy and a facial massage adapted to the skin.',
      'Tractament complet amb higiene, exfoliació, neteja de porus, màscara, fototeràpia i massatge facial adaptat a la pell.'
    ),
    prices: [price(60, 75)],
  },
  {
    id: 'timeless-glow',
    category: 'faciales-corporales',
    section: 'facial',
    image: '/lavin/svc-timeless.webp',
    name: 'LAVIN Timeless Glow',
    subtitle: text('Tratamiento facial avanzado', 'Advanced facial treatment', 'Tractament facial avançat'),
    description: text(
      'Tratamiento facial avanzado con radiofrecuencia, microneedling, HydraFacial, LED y masaje facial para una piel más firme, uniforme y luminosa.',
      'An advanced facial with radiofrequency, microneedling, HydraFacial, LED and facial massage.',
      'Tractament facial avançat amb radiofreqüència, microneedling, HydraFacial, LED i massatge facial.'
    ),
    prices: [price(60, 85)],
  },
  {
    id: 'silk-skin',
    category: 'faciales-corporales',
    section: 'body',
    image: '/lavin/svc-silk.webp',
    name: 'LAVIN Silk Skin',
    subtitle: text('Exfoliación corporal premium', 'Premium body exfoliation', 'Exfoliació corporal premium'),
    description: text(
      'Preparación de la piel, exfoliación corporal completa con productos naturales, retirada del producto e hidratación final.',
      'Skin preparation, a full-body exfoliation with natural products, removal of the product and a final hydration.',
      'Preparació de la pell, exfoliació corporal completa amb productes naturals, retirada del producte i hidratació final.'
    ),
    prices: [price(60, 75)],
  },
  {
    id: 'body-scrub',
    category: 'faciales-corporales',
    section: 'body',
    image: '/lavin/svc-scrub.webp',
    name: 'LAVIN Body Scrub',
    subtitle: text('Exfoliación corporal', 'Body exfoliation', 'Exfoliació corporal'),
    description: text(
      'Exfoliación corporal con aceite vegetal, azúcar moreno y frutas, seguida de masaje y ducha.',
      'Body exfoliation with vegetable oil, brown sugar and fruit, followed by massage and a shower.',
      'Exfoliació corporal amb oli vegetal, sucre morè i fruites, seguida de massatge i dutxa.'
    ),
    prices: [price(45, 50), price(60, 60)],
  },
  {
    id: 'sensation-bath',
    category: 'rituales-individuales',
    section: 'bath',
    image: '/lavin/svc-bath.webp',
    name: 'Sensation Bath for One',
    subtitle: text('Baño privado', 'Private bath', 'Bany privat'),
    description: text(
      'Baño espumoso con sales marinas y aromas a elegir: Lavender Serenity, Rosemary Reset o Cinnamon Uplift.',
      'A foaming bath with sea salts and a choice of Lavender Serenity, Rosemary Reset or Cinnamon Uplift.',
      'Bany escumós amb sals marines i aromes a triar: Lavender Serenity, Rosemary Reset o Cinnamon Uplift.'
    ),
    prices: [price(30, 40), price(45, 50)],
  },
  {
    id: 'sensation-bath-two',
    category: 'rituales-pareja',
    section: 'bath',
    image: '/lavin/svc-bath-two.webp',
    name: 'Sensation Bath for Two',
    subtitle: text('Baño aromático compartido', 'Shared aromatic bath', 'Bany aromàtic compartit'),
    description: text(
      'Baño aromático privado para dos con sales marinas y una selección de tres aromas: Lavender Serenity, Rosemary Reset o Cinnamon Uplift.',
      'A private aromatic bath for two with sea salts and a choice of Lavender Serenity, Rosemary Reset or Cinnamon Uplift.',
      'Bany aromàtic privat per a dues persones amb sals marines i una selecció de tres aromes: Lavender Serenity, Rosemary Reset o Cinnamon Uplift.'
    ),
    prices: [price(30, 50), price(45, 65)],
    perCouple: true,
  },
  {
    id: 'relax-glow',
    category: 'rituales-individuales',
    section: 'individual',
    image: '/lavin/svc-relax-glow.webp',
    name: 'Relax & Glow',
    subtitle: text('Masaje y ritual facial', 'Massage and facial ritual', 'Massatge i ritual facial'),
    description: text(
      'Masaje relajante de 30 minutos combinado con un ritual facial Gua Sha de 45 minutos, una copa de cava y un bombón de chocolate.',
      'A 30-minute relaxing massage combined with a 45-minute gua sha facial ritual, a glass of cava and a chocolate.',
      'Massatge relaxant de 30 minuts combinat amb un ritual facial Gua Sha de 45 minuts, una copa de cava i una bombó de xocolata.'
    ),
    prices: [price(75, 85)],
  },
  {
    id: 'barcelona-zen',
    category: 'rituales-individuales',
    section: 'individual',
    image: '/lavin/svc-zen.webp',
    name: 'Barcelona Zen Escape',
    subtitle: text('Masaje y baño privado', 'Massage and private bath', 'Massatge i bany privat'),
    description: text(
      '30 min de baño aromático privado y 30 min de masaje relajante. Incluye una copa de cava y un bombón.',
      '30 minutes in a private aromatic bath and 30 minutes of relaxing massage. Includes a glass of cava and a chocolate.',
      '30 min de bany aromàtic privat i 30 min de massatge relaxant. Inclou una copa de cava i una bombó.'
    ),
    prices: [price(60, 70), price(90, 90)],
  },
  {
    id: 'hot-stone-serenity',
    category: 'rituales-individuales',
    section: 'individual',
    image: '/lavin/svc-hot-serenity.webp',
    name: 'Hot Stone Serenity',
    subtitle: text('Masaje y piedras calientes', 'Massage and hot stones', 'Massatge i pedres calentes'),
    description: text(
      '30 min de masaje con piedras calientes y 30 min de masaje relajante. Incluye cava y bombón.',
      '30 minutes of hot stone massage and 30 minutes of relaxing massage. Includes cava and a chocolate.',
      '30 min de massatge amb pedres calentes i 30 min de massatge relaxant. Inclou cava i bombó.'
    ),
    prices: [price(60, 75)],
  },
  {
    id: 'ultimate-bath-glow',
    category: 'rituales-individuales',
    section: 'individual',
    image: '/lavin/svc-bath-glow.webp',
    name: 'Ultimate Bath Glow',
    subtitle: text('Masaje, baño y facial', 'Massage, bath and facial', 'Massatge, bany i facial'),
    description: text(
      '30 min de baño privado, 45 min de ritual facial Gua Sha y 30 min de masaje relajante. Incluye cava y bombones.',
      '30 minutes in a private bath, 45 minutes of gua sha facial ritual and 30 minutes of relaxing massage. Includes cava and chocolates.',
      '30 min de bany privat, 45 min de ritual facial Gua Sha i 30 min de massatge relaxant. Inclou cava i bombons.'
    ),
    prices: [price(105, 99)],
  },
  {
    id: 'hot-stone-glow',
    category: 'rituales-individuales',
    section: 'individual',
    image: '/lavin/svc-stone-glow.webp',
    name: 'Hot Stone & Glow Ritual',
    subtitle: text('Masaje, piedras y facial', 'Massage, stones and facial', 'Massatge, pedres i facial'),
    description: text(
      'Masaje con piedras calientes, masaje relajante y ritual facial Gua Sha. Incluye cava y bombones.',
      'Hot stone massage, relaxing massage and a gua sha facial ritual. Includes cava and chocolates.',
      'Massatge amb pedres calentes, massatge relaxant i ritual facial Gua Sha. Inclou cava i bombons.'
    ),
    prices: [price(105, 99)],
  },
  {
    id: 'ultimate-thermal',
    category: 'rituales-individuales',
    section: 'individual',
    image: '/lavin/svc-thermal.webp',
    name: 'Ultimate Thermal Escape',
    subtitle: text('Masaje, piedras y baño', 'Massage, stones and bath', 'Massatge, pedres i bany'),
    description: text(
      '30 min de baño privado, 30 min de piedras calientes y 30 min de masaje relajante. Incluye cava y bombones.',
      '30 minutes in a private bath, 30 minutes of hot stones and 30 minutes of relaxing massage. Includes cava and chocolates.',
      '30 min de bany privat, 30 min de pedres calentes i 30 min de massatge relaxant. Inclou cava i bombons.'
    ),
    prices: [price(90, 90)],
  },
  {
    id: 'couple-escape',
    category: 'rituales-pareja',
    section: 'couple',
    image: '/lavin/svc-couple-escape.webp',
    name: 'Barcelona Couple Escape',
    subtitle: text('Masajes y baño compartido', 'Massages and a shared bath', 'Massatges i bany compartit'),
    description: text(
      '30 min de baño aromático compartido y 60 min de masajes relajantes simultáneos. Incluye cava y bombones.',
      '30 minutes in a shared aromatic bath and 60 minutes of relaxing massages at the same time. Includes cava and chocolates.',
      '30 min de bany aromàtic compartit i 60 min de massatges relaxants simultanis. Inclou cava i bombons.'
    ),
    prices: [price(90, 150)],
    perCouple: true,
  },
  {
    id: 'romantic-signature',
    category: 'rituales-pareja',
    section: 'couple',
    image: '/lavin/svc-romantic.webp',
    name: 'LAVIN Romantic Signature',
    subtitle: text('Masajes, piedras y baño', 'Massages, stones and a bath', 'Massatges, pedres i bany'),
    description: text(
      '30 min de baño compartido y 60 min de masaje simultáneo con piedras calientes. Incluye cava y bombones.',
      '30 minutes in a shared bath and 60 minutes of simultaneous hot stone massage. Includes cava and chocolates.',
      '30 min de bany compartit i 60 min de massatge simultani amb pedres calentes. Inclou cava i bombons.'
    ),
    prices: [price(90, 160)],
    perCouple: true,
  },
  {
    id: 'grande-escape',
    category: 'rituales-pareja',
    section: 'couple',
    image: '/lavin/svc-grande.webp',
    name: 'LAVIN Grande Escape',
    subtitle: text('La experiencia ampliada', 'The extended experience', 'L’experiència ampliada'),
    description: text(
      '30 min de baño compartido, 60 min de masaje con piedras calientes y 45 min de ritual facial Gua Sha por persona. Incluye cava y bombones.',
      '30 minutes in a shared bath, 60 minutes of hot stone massage and 45 minutes of gua sha facial ritual per person. Includes cava and chocolates.',
      '30 min de bany compartit, 60 min de massatge amb pedres calentes i 45 min de ritual facial Gua Sha per persona. Inclou cava i bombons.'
    ),
    prices: [price(135, 195)],
    perCouple: true,
  },
  {
    id: 'sculpt-define',
    category: 'faciales-corporales',
    section: 'body',
    image: '/lavin/svc-sculpt.webp',
    name: 'LAVIN Sculpt & Define',
    subtitle: text('Masaje modelador', 'Contouring massage', 'Massatge modelador'),
    description: text(
      'Maniobras manuales firmes y precisas para mejorar temporalmente el aspecto de la piel y definir visualmente el contorno corporal.',
      'Firm, precise manual work to temporarily improve the look of the skin and visually define body contour.',
      'Maniobres manuals fermes i precises per millorar temporalment l’aspecte de la pell i definir visualment el contorn corporal.'
    ),
    prices: [price(60, 75, { sessions: 6, amount: 370 })],
  },
  {
    id: 'body-contour',
    category: 'faciales-corporales',
    section: 'body',
    image: '/lavin/svc-contour.webp',
    name: 'LAVIN Body Contour',
    subtitle: text('Tratamiento reductor', 'Reducing treatment', 'Tractament reductor'),
    description: text(
      'Tratamiento centrado en dos zonas corporales, como abdomen, muslos, glúteos o brazos, con seguimiento personalizado y registro de medidas.',
      'A treatment focused on two areas, such as the abdomen, thighs, glutes or arms, with personal follow-up and a record of measurements.',
      'Tractament centrat en dues zones corporals, com abdomen, cuixes, glutis o braços, amb seguiment personalitzat i registre de mesures.'
    ),
    prices: [price(60, 79, { sessions: 6, amount: 400 })],
  },
  {
    id: 'anti-cellulite',
    category: 'faciales-corporales',
    section: 'body',
    image: '/lavin/cat-corporales.webp',
    name: 'LAVIN Anti-Cellulite Ritual',
    subtitle: text('Masaje anticelulítico', 'Anti-cellulite massage', 'Massatge anticel·lulític'),
    description: text(
      'Tratamiento manual adaptado a las zonas que se desean trabajar para mejorar temporalmente el aspecto y la textura de la piel.',
      'Manual treatment adapted to the areas you want to work, to temporarily improve the look and texture of the skin.',
      'Tractament manual adaptat a les zones que es volen treballar per millorar temporalment l’aspecte i la textura de la pell.'
    ),
    prices: [price(60, 85, { sessions: 6, amount: 400 })],
  },
  {
    id: 'birthday-ritual',
    category: 'celebraciones',
    section: 'group',
    image: '/lavin/room-rozhin.webp',
    name: 'LAVIN Birthday Ritual for Two',
    subtitle: text('Celebración para dos', 'Celebration for two', 'Celebració per a dos'),
    description: text(
      'Sala VIP con baño privado, dos masajes simultáneos de 60 min, 15 min adicionales de piedras calientes o masaje facial, cava o alternativa, aperitivos, bombones y decoración. Precio habitual 175 €, con un 20 % de descuento.',
      'VIP room with a private bath, two simultaneous 60-minute massages, 15 extra minutes of hot stones or facial massage, cava or an alternative, appetizers, chocolates and decoration. Usual price 175 €, with 20% off.',
      'Sala VIP amb bany privat, dos massatges simultanis de 60 min, 15 min addicionals de pedres calentes o massatge facial, cava o alternativa, aperitius, bombons i decoració. Preu habitual 175 €, amb un 20 % de descompte.'
    ),
    prices: [price(120, 140)],
    perCouple: true,
  },
  {
    id: 'anniversary-ritual',
    category: 'celebraciones',
    section: 'group',
    image: '/lavin/svc-romantic.webp',
    name: 'LAVIN Anniversary Ritual for Two',
    subtitle: text('Aniversario para dos', 'Anniversary for two', 'Aniversari per a dos'),
    description: text(
      'Sala VIP con baño aromático privado, dos masajes de 60 min, 15 min adicionales de piedras calientes o facial, cava o alternativa, aperitivos y bombones.',
      'VIP room with a private aromatic bath, two 60-minute massages, 15 extra minutes of hot stones or a facial, cava or an alternative, appetizers and chocolates.',
      'Sala VIP amb bany aromàtic privat, dos massatges de 60 min, 15 min addicionals de pedres calentes o facial, cava o alternativa, aperitius i bombons.'
    ),
    prices: [price(120, 180)],
    perCouple: true,
  },
  {
    id: 'friends-escape',
    category: 'celebraciones',
    section: 'group',
    image: '/lavin/room-lounge.webp',
    name: 'The Friends’ Escape Signature',
    subtitle: text('Para 4 a 6 personas', 'For 4 to 6 people', 'Per a 4 a 6 persones'),
    description: text(
      'Para 4 a 6 personas. Incluye masaje de 60 min, cava o alternativa, aperitivos, bombones y acceso a lounge privado. Personalizable.',
      'For 4 to 6 people. Includes a 60-minute massage, cava or an alternative, appetizers, chocolates and access to the private lounge. It can be personalized.',
      'Per a 4 a 6 persones. Inclou massatge de 60 min, cava o alternativa, aperitius, bombons i accés al lounge privat. Personalitzable.'
    ),
    prices: [price(120, 69)],
  },
  {
    id: 'birthday-escape',
    category: 'celebraciones',
    section: 'group',
    image: '/lavin/cat-grupo.webp',
    name: 'The Birthday Escape',
    subtitle: text('Cumpleaños para 4 a 6 personas', 'Birthday for 4 to 6 people', 'Aniversari per a 4 a 6 persones'),
    description: text(
      'Para 4 a 6 personas. Incluye baño aromático, masaje, decoración, aperitivos, cava o alternativa, bombones y detalle de cumpleaños. Duración aproximada de 180 min.',
      'For 4 to 6 people. Includes an aromatic bath, massage, decoration, appetizers, cava or an alternative, chocolates and a birthday detail. About 180 minutes.',
      'Per a 4 a 6 persones. Inclou bany aromàtic, massatge, decoració, aperitius, cava o alternativa, bombons i detall d’aniversari. Durada aproximada de 180 min.'
    ),
    prices: [price(180, 89)],
  },
]

export const aromas = [
  {
    id: 'lavender',
    image: '/lavin/aroma-lavender.webp',
    name: 'Lavender Serenity',
    note: text('Lavanda y manzanilla', 'Lavender and chamomile', 'Espígol i camamilla'),
  },
  {
    id: 'rosemary',
    image: '/lavin/aroma-rosemary.webp',
    name: 'Rosemary Reset',
    note: text('Romero y menta marroquí', 'Rosemary and Moroccan mint', 'Romaní i menta marroquina'),
  },
  {
    id: 'cinnamon',
    image: '/lavin/aroma-cinnamon.webp',
    name: 'Cinnamon Uplift',
    note: text('Naranja dulce y canela', 'Sweet orange and cinnamon', 'Taronja dolça i canyella'),
  },
]

export const rooms = [
  {
    id: 'rozhin',
    floor: 'upper',
    image: '/lavin/room-rozhin.webp',
    name: 'Rozhin',
    kicker: text('Experiencia VIP con bañera.', 'VIP experience with a bathtub.', 'Experiència VIP amb banyera.'),
    description: text(
      'Nuestro espacio más exclusivo. Diseñado para disfrutar de una experiencia completa, cuenta con bañera y ducha, ideal para tratamientos individuales o en pareja.',
      'Our most exclusive room. It has a bathtub and a shower, for individual treatments or for two.',
      'El nostre espai més exclusiu. Dissenyat per a una experiència completa, amb banyera i dutxa, ideal per a tractaments individuals o en parella.'
    ),
  },
  {
    id: 'agrin',
    floor: 'upper',
    image: '/lavin/room-agrin.webp',
    name: 'Agrin',
    kicker: text('Intimidad y bienestar.', 'Privacy and ease.', 'Intimitat i benestar.'),
    description: text(
      'Una cabina acogedora y versátil, perfecta para tratamientos individuales y masajes en pareja. Equipada con ducha, ofrece un ambiente íntimo y confortable.',
      'A warm, versatile room for individual treatments and couples massages, with a shower.',
      'Una cabina acollidora i versàtil, perfecta per a tractaments individuals i massatges en parella. Equipat amb dutxa.'
    ),
  },
  {
    id: 'shevin',
    floor: 'upper',
    image: '/lavin/room-shevin.webp',
    name: 'Shevin',
    kicker: text('Un espacio para desconectar.', 'A room to switch off.', 'Un espai per desconnectar.'),
    description: text(
      'Diseñada para experiencias individuales y en pareja, Shevin combina privacidad, comodidad y una atmósfera cálida. Cuenta con ducha y todo lo necesario para disfrutar de un momento de tranquilidad.',
      'For one or for two, Shevin combines privacy, comfort and a warm atmosphere, with a shower.',
      'Pensada per a experiències individuals i en parella, Shevin combina privacitat, comoditat i una atmosfera càlida. Té dutxa.'
    ),
  },
  {
    id: 'lounge',
    floor: 'upper',
    image: '/lavin/room-lounge.webp',
    name: 'Lounge',
    kicker: text('Un momento para compartir.', 'A moment to share.', 'Un moment per compartir.'),
    description: text(
      'Nuestro Lounge es mucho más que una zona de descanso. Un espacio elegante y acogedor para relajarte después de un masaje, compartir una conversación o celebrar ocasiones especiales en grupo.',
      'More than a rest area: an elegant room to linger after a massage, talk, or mark a group occasion.',
      'El nostre Lounge és molt més que una zona de descans. Un espai elegant i acollidor per relaxar-te després d’un massatge, conversar o celebrar en grup.'
    ),
  },
  {
    id: 'nehin',
    floor: 'lower',
    image: '/lavin/room-nehin.webp',
    name: 'Nehin',
    kicker: text('Tu momento personal.', 'Your own moment.', 'El teu moment personal.'),
    description: text(
      'Un espacio íntimo y acogedor, especialmente preparado para tratamientos individuales. Nehin ofrece un ambiente tranquilo y confortable donde dedicarte tiempo y disfrutar de una experiencia de masaje personalizada.',
      'An intimate room prepared for individual treatments, quiet and comfortable.',
      'Un espai íntim i acollidor, especialment preparat per a tractaments individuals. Nehin ofereix un ambient tranquil i confortable.'
    ),
  },
  {
    id: 'reception',
    floor: 'lower',
    image: '/lavin/room-reception.webp',
    name: 'Recepción',
    kicker: text('Tu bienvenida a LAVIN.', 'Your welcome to LAVIN.', 'La teva benvinguda a LAVIN.'),
    description: text(
      'Un espacio elegante y cálido donde comienza tu experiencia. Te recibimos con atención personalizada y cuidamos cada detalle para que te sientas cómodo desde el primer momento.',
      'An elegant, warm room where the visit begins, with a personal welcome.',
      'Un espai elegant i càlid on comença la teva experiència. Et rebem amb atenció personalitzada des del primer moment.'
    ),
  },
]

export function getCategory(id) {
  return categories.find((category) => category.id === id) || null
}

const serviceOrder = {
  'masajes-individuales': ['lavin-relax', 'lavin-release', 'deep-tissue-intense', 'aroma-serenity', 'lavin-hot-stone', 'four-hands-symphony', 'back-neck-shoulders', 'sole-harmony'],
  'masajes-pareja': ['couple-relax', 'hot-stone-for-two', 'cranial-bliss-two'],
  'rituales-individuales': ['barcelona-zen', 'hot-stone-serenity', 'relax-glow', 'ultimate-bath-glow', 'hot-stone-glow', 'ultimate-thermal', 'sensation-bath'],
  'rituales-pareja': ['couple-escape', 'romantic-signature', 'grande-escape', 'sensation-bath-two'],
  'faciales-corporales': ['express-glow', 'deep-cleanse', 'timeless-glow', 'cranial-bliss', 'body-scrub', 'silk-skin', 'body-contour', 'sculpt-define', 'anti-cellulite'],
  celebraciones: ['birthday-ritual', 'anniversary-ritual', 'friends-escape', 'birthday-escape'],
}

export function servicesFor(categoryId) {
  const items = services.filter((service) => service.category === categoryId)
  const order = serviceOrder[categoryId] || []
  return [...items].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
}

export function getService(id) {
  return services.find((service) => service.id === id) || null
}

export function pick(field, lang) {
  if (!field) return ''
  if (typeof field === 'string') return field
  return field[lang] || field.es
}

export function formatEuro(amount) {
  return `${amount} €`
}

export function priceLabel(entry, service, lang) {
  const couple = service.perCouple
    ? lang === 'en'
      ? ' per couple'
      : lang === 'ca'
        ? ' per parella'
        : ' por pareja'
    : ''
  if (entry.minutes == null) return `${formatEuro(entry.amount)}${couple}`
  return `${entry.minutes} min — ${formatEuro(entry.amount)}${couple}`
}
