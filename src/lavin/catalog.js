const text = (es, en, ca) => ({ es, en, ca })

export const categories = [
  {
    id: 'masajes',
    order: '01',
    image: '/lavin/cat-masajes.webp',
    hero: '/lavin/hero-masajes.webp',
    heroWidth: 993,
    heroHeight: 309,
    title: text('Masajes', 'Massages', 'Massatges'),
    card: text('Individuales y parejas.', 'Individual and couples.', 'Individuals i en parella.'),
    eyebrow: text('Nuestras experiencias', 'Our experiences', 'Les nostres experiències'),
    intro: text(
      'Rituales de bienestar diseñados para relajar el cuerpo, equilibrar la mente y reconectar contigo.',
      'Wellness rituals designed to relax the body, settle the mind and reconnect with yourself.',
      'Rituals de benestar pensats per relaxar el cos, equilibrar la ment i reconnectar amb tu.'
    ),
  },
  {
    id: 'rituales-faciales',
    order: '02',
    image: '/lavin/cat-faciales.webp',
    hero: '/lavin/hero-faciales.webp',
    heroWidth: 1669,
    heroHeight: 585,
    title: text('Rituales faciales y corporales', 'Facial and body rituals', 'Rituals facials i corporals'),
    card: text(
      'Cuidado facial, exfoliación y baños aromáticos.',
      'Facial care, exfoliation and aromatic baths.',
      'Cura facial, exfoliació i banys aromàtics.'
    ),
    eyebrow: text('Nuestras experiencias', 'Our experiences', 'Les nostres experiències'),
    intro: text(
      'Cuidado facial, renovación de la piel y baños aromáticos diseñados para reconectar cuerpo y mente.',
      'Facial care, skin renewal and aromatic baths designed to reconnect body and mind.',
      'Cura facial, renovació de la pell i banys aromàtics pensats per reconnectar cos i ment.'
    ),
  },
  {
    id: 'rituales-combinados',
    order: '03',
    image: '/lavin/cat-combinados.webp',
    hero: '/lavin/exp-banner.webp',
    heroWidth: 1800,
    heroHeight: 640,
    title: text('Rituales combinados', 'Combined rituals', 'Rituals combinats'),
    card: text(
      'Experiencias que combinan masaje, facial y baño.',
      'Experiences that combine massage, facial care and a bath.',
      'Experiències que combinen massatge, facial i bany.'
    ),
    eyebrow: text('Nuestras experiencias', 'Our experiences', 'Les nostres experiències'),
    intro: text(
      'Masaje, cuidado facial y baño aromático reunidos en una sola visita.',
      'Massage, facial care and an aromatic bath gathered into a single visit.',
      'Massatge, cura facial i bany aromàtic reunits en una sola visita.'
    ),
  },
  {
    id: 'tratamientos-corporales',
    order: '04',
    image: '/lavin/cat-corporales.webp',
    hero: '/lavin/hero-corporales.webp',
    heroWidth: 1800,
    heroHeight: 600,
    title: text('Tratamientos corporales', 'Body treatments', 'Tractaments corporals'),
    card: text(
      'Modeladores, reductores y anticelulíticos.',
      'Contour, reducing and anti-cellulite treatments.',
      'Modeladors, reductors i anticel·lulítics.'
    ),
    eyebrow: text('Nuestras experiencias', 'Our experiences', 'Les nostres experiències'),
    intro: text(
      'Tratamientos corporales especializados, con duración, precio y bono publicados por el estudio.',
      'Specialized body treatments, with duration, price and session packs published by the studio.',
      'Tractaments corporals especialitzats, amb durada, preu i bonus publicats per l’estudi.'
    ),
    disclaimer: text(
      'Los resultados varían según cada persona. Estos tratamientos no garantizan la pérdida de grasa, la reducción permanente de medidas ni la eliminación de la celulitis.',
      'Results vary from person to person. These treatments do not guarantee fat loss, a permanent change in measurements, or the removal of cellulite.',
      'Els resultats varien segons cada persona. Aquests tractaments no garanteixen la pèrdua de greix, la reducció permanent de mesures ni l’eliminació de la cel·lulitis.'
    ),
  },
  {
    id: 'celebraciones',
    order: '05',
    image: '/lavin/cat-grupo.webp',
    hero: '/lavin/cat-grupo.webp',
    heroWidth: 900,
    heroHeight: 900,
    title: text('Celebraciones en grupo', 'Group celebrations', 'Celebracions en grup'),
    card: text(
      'Rituales para compartir y crear recuerdos únicos.',
      'Rituals to share and create a singular memory.',
      'Rituals per compartir i crear records únics.'
    ),
    eyebrow: text('Nuestras experiencias', 'Our experiences', 'Les nostres experiències'),
    intro: text(
      'Rituales para compartir en el lounge y en las cabinas. El formato, el número de personas y el precio se confirman con el estudio.',
      'Rituals to share in the lounge and treatment rooms. Format, group size and price are confirmed with the studio.',
      'Rituals per compartir al lounge i a les cabines. El format, el nombre de persones i el preu es confirmen amb l’estudi.'
    ),
    inquiry: true,
  },
  {
    id: 'complementos',
    order: '06',
    image: '/lavin/cat-complementos.webp',
    hero: '/lavin/cat-complementos.webp',
    heroWidth: 900,
    heroHeight: 900,
    title: text('Complementos', 'Complements', 'Complements'),
    card: text(
      'Cuidados y extras que potencian tu experiencia de bienestar.',
      'Care and extras that extend your wellness visit.',
      'Cures i extres que potencien la teva experiència de benestar.'
    ),
    eyebrow: text('Nuestras experiencias', 'Our experiences', 'Les nostres experiències'),
    intro: text(
      'Aceites, sales y detalles que acompañan la visita. Los complementos disponibles se confirman al reservar.',
      'Oils, salts and details that accompany the visit. Available complements are confirmed when you book.',
      'Olis, sals i detalls que acompanyen la visita. Els complements disponibles es confirmen en reservar.'
    ),
    inquiry: true,
  },
]

const price = (minutes, amount, pack) => ({ minutes, amount, pack: pack || null })

export const services = [
  {
    id: 'lavin-relax',
    category: 'masajes',
    section: 'individual',
    image: '/lavin/svc-relax.webp',
    name: 'LAVIN Relax',
    subtitle: text('Masaje relajante', 'Relaxing massage', 'Massatge relaxant'),
    description: text(
      'Un masaje suave y envolvente que combina movimientos fluidos y aceites para liberar tensiones, reducir el estrés y disfrutar de una profunda sensación de calma.',
      'A soft, enveloping massage of fluid movements and oils, for ease, calm and a quiet pause.',
      'Un massatge suau i envolvent que combina moviments fluids i olis per alliberar tensions i gaudir d’una sensació de calma.'
    ),
    prices: [price(30, 42), price(60, 60), price(90, 80)],
  },
  {
    id: 'lavin-release',
    category: 'masajes',
    section: 'individual',
    image: '/lavin/svc-release.webp',
    name: 'LAVIN Release',
    subtitle: text('Masaje descontracturante', 'Tension-release massage', 'Massatge descontracturant'),
    description: text(
      'Un masaje específico con presión adaptada para trabajar las zonas de tensión muscular, especialmente espalda, cuello y hombros.',
      'A focused massage with pressure adapted to areas of muscle tension, especially the back, neck and shoulders.',
      'Un massatge específic amb pressió adaptada per treballar les zones de tensió muscular, especialment esquena, coll i espatlles.'
    ),
    prices: [price(30, 45), price(60, 70), price(90, 100)],
  },
  {
    id: 'deep-tissue-intense',
    category: 'masajes',
    section: 'individual',
    image: '/lavin/svc-deep.webp',
    name: 'Deep Tissue Intense',
    subtitle: text('Masaje de tejido profundo', 'Deep tissue massage', 'Massatge de teixit profund'),
    description: text(
      'Técnicas manuales y presiones intensas adaptadas a cada persona para trabajar la tensión muscular y favorecer una mayor sensación de movilidad.',
      'Manual techniques and firm pressure adapted to each person, for muscle tension and a freer feeling of movement.',
      'Tècniques manuals i pressions intenses adaptades a cada persona per treballar la tensió muscular i afavorir una major sensació de mobilitat.'
    ),
    prices: [price(30, 45), price(60, 70), price(90, 105)],
  },
  {
    id: 'aroma-serenity',
    category: 'masajes',
    section: 'individual',
    image: '/lavin/svc-aroma.webp',
    name: 'Aroma Serenity',
    subtitle: text('Masaje con aromaterapia', 'Aromatherapy massage', 'Massatge amb aromateràpia'),
    description: text(
      'Una experiencia sensorial que combina masaje relajante y aceites esenciales para favorecer la desconexión y el bienestar.',
      'A sensory experience combining a relaxing massage and essential oils, for a pause and a feeling of well-being.',
      'Una experiència sensorial que combina massatge relaxant i olis essencials per afavorir la desconnexió i el benestar.'
    ),
    prices: [price(60, 65), price(90, 85)],
  },
  {
    id: 'lavin-hot-stone',
    category: 'masajes',
    section: 'individual',
    image: '/lavin/svc-stones.webp',
    name: 'LAVIN Hot Stone',
    subtitle: text('Masaje con piedras calientes', 'Hot stone massage', 'Massatge amb pedres calentes'),
    description: text(
      'El calor de las piedras y los movimientos envolventes crean una experiencia reconfortante que invita a relajar el cuerpo y desconectar.',
      'The warmth of the stones and enveloping movements create a comforting experience that invites the body to relax.',
      'La calor de les pedres i els moviments envolvents creen una experiència reconfortant que convida a relaxar el cos i desconnectar.'
    ),
    prices: [price(30, 40), price(60, 60)],
  },
  {
    id: 'four-hands-symphony',
    category: 'masajes',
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
    category: 'masajes',
    section: 'individual',
    image: '/lavin/svc-back.webp',
    name: 'Back, Neck & Shoulders',
    subtitle: text('Espalda, cuello y hombros', 'Back, neck and shoulders', 'Esquena, coll i espatlles'),
    description: text(
      'Un masaje focalizado para aliviar la sensación de sobrecarga y relajar las zonas que más sufren el estrés diario.',
      'A focused massage for the feeling of overload, and for the areas that carry the day.',
      'Un massatge focalitzat per alleujar la sensació de sobrecàrrega i relaxar les zones que més noten l’estrès diari.'
    ),
    prices: [price(30, 40), price(90, 60)],
  },
  {
    id: 'cranial-bliss',
    category: 'rituales-faciales',
    section: 'facial',
    image: '/lavin/svc-cranial.webp',
    name: 'Cranial Bliss For One',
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
    category: 'rituales-faciales',
    section: 'facial',
    image: '/lavin/svc-express.webp',
    name: 'LAVIN Express Glow For One',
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
    category: 'rituales-faciales',
    section: 'facial',
    image: '/lavin/svc-cleanse.webp',
    name: 'LAVIN Deep Cleanse',
    subtitle: text('Tratamiento facial profundo', 'Deep facial treatment', 'Tractament facial profund'),
    description: text(
      'Tratamiento completo con higiene, exfoliación, limpieza de poros, mascarilla, fototerapia y masaje facial adaptado a la piel.',
      'A full treatment with cleansing, exfoliation, pore cleaning, a mask, light therapy and a facial massage adapted to the skin.',
      'Tractament complet amb higiene, exfoliació, neteja de porus, màscara, fototeràpia i massatge facial adaptat a la pell.'
    ),
    prices: [price(60, 70)],
  },
  {
    id: 'timeless-glow',
    category: 'rituales-faciales',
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
    category: 'rituales-faciales',
    section: 'body',
    image: '/lavin/svc-silk.webp',
    name: 'LAVIN Silk Skin',
    subtitle: text('Exfoliación corporal premium', 'Premium body exfoliation', 'Exfoliació corporal premium'),
    description: text(
      'Renovación de la piel con exfoliación, envoltura e hidratación para una piel suave y revitalizada.',
      'Skin renewal with exfoliation, a wrap and hydration, for skin that feels soft.',
      'Renovació de la pell amb exfoliació, embolcall i hidratació per a una pell suau i revitalitzada.'
    ),
    prices: [price(45, 60)],
  },
  {
    id: 'body-scrub',
    category: 'rituales-faciales',
    section: 'body',
    image: '/lavin/svc-scrub.webp',
    name: 'LAVIN Body Scrub',
    subtitle: text('Exfoliación corporal', 'Body exfoliation', 'Exfoliació corporal'),
    description: text(
      'Exfoliación corporal con aceite vegetal, azúcar moreno y frutas, seguida de masaje y ducha.',
      'Body exfoliation with vegetable oil, brown sugar and fruit, followed by massage and a shower.',
      'Exfoliació corporal amb oli vegetal, sucre morè i fruites, seguida de massatge i dutxa.'
    ),
    prices: [price(45, 50)],
  },
  {
    id: 'sensation-bath',
    category: 'rituales-faciales',
    section: 'bath',
    image: '/lavin/svc-bath.webp',
    name: 'Sensation Bath',
    subtitle: text('Baño aromático privado', 'Private aromatic bath', 'Bany aromàtic privat'),
    description: text(
      'Baño aromático privado con sales marinas y aromas cuidadosamente seleccionados.',
      'A private aromatic bath with sea salts and carefully chosen scents.',
      'Bany aromàtic privat amb sals marines i aromes seleccionats amb cura.'
    ),
    prices: [price(30, 40)],
  },
  {
    id: 'sensation-bath-two',
    category: 'rituales-faciales',
    section: 'bath',
    image: '/lavin/svc-bath-two.webp',
    name: 'Sensation Bath for Two',
    subtitle: text('Baño aromático compartido', 'Shared aromatic bath', 'Bany aromàtic compartit'),
    description: text(
      'Una experiencia de baño para dos, ideal para complementar un masaje o disfrutar de un momento de intimidad y desconexión.',
      'A bath for two, to follow a massage or to take a private pause together.',
      'Una experiència de bany per a dues persones, ideal per complementar un massatge o gaudir d’un moment d’intimitat.'
    ),
    prices: [price(30, 50)],
    perCouple: true,
  },
  {
    id: 'relax-glow',
    category: 'rituales-combinados',
    section: 'individual',
    image: '/lavin/svc-relax-glow.webp',
    name: 'Relax & Glow',
    subtitle: text('Masaje y ritual facial', 'Massage and facial ritual', 'Massatge i ritual facial'),
    description: text(
      'Masaje relajante de 30 minutos combinado con un ritual facial Gua Sha de 45 minutos, una copa de cava y un bombón de chocolate.',
      'A 30-minute relaxing massage combined with a 45-minute gua sha facial ritual, a glass of cava and a chocolate.',
      'Massatge relaxant de 30 minuts combinat amb un ritual facial Gua Sha de 45 minuts, una copa de cava i una bombó de xocolata.'
    ),
    prices: [price(75, 75)],
  },
  {
    id: 'barcelona-zen',
    category: 'rituales-combinados',
    section: 'individual',
    image: '/lavin/svc-zen.webp',
    name: 'Barcelona Zen Escape',
    subtitle: text('Masaje y baño privado', 'Massage and private bath', 'Massatge i bany privat'),
    description: text(
      'Masaje relajante combinado con un baño privado de sales aromáticas.',
      'A relaxing massage combined with a private bath of aromatic salts.',
      'Massatge relaxant combinat amb un bany privat de sals aromàtiques.'
    ),
    prices: [price(60, 69)],
  },
  {
    id: 'hot-stone-serenity',
    category: 'rituales-combinados',
    section: 'individual',
    image: '/lavin/svc-hot-serenity.webp',
    name: 'Hot Stone Serenity',
    subtitle: text('Masaje y piedras calientes', 'Massage and hot stones', 'Massatge i pedres calentes'),
    description: text(
      'Masaje relajante combinado con un masaje de piedras calientes.',
      'A relaxing massage combined with a hot stone massage.',
      'Massatge relaxant combinat amb un massatge de pedres calentes.'
    ),
    prices: [price(60, 70)],
  },
  {
    id: 'ultimate-bath-glow',
    category: 'rituales-combinados',
    section: 'individual',
    image: '/lavin/svc-bath-glow.webp',
    name: 'Ultimate Bath Glow',
    subtitle: text('Masaje, baño y facial', 'Massage, bath and facial', 'Massatge, bany i facial'),
    description: text(
      'Masaje relajante, baño privado aromático y ritual facial Gua Sha.',
      'A relaxing massage, a private aromatic bath and a gua sha facial ritual.',
      'Massatge relaxant, bany privat aromàtic i ritual facial Gua Sha.'
    ),
    prices: [price(105, 97)],
  },
  {
    id: 'hot-stone-glow',
    category: 'rituales-combinados',
    section: 'individual',
    image: '/lavin/svc-stone-glow.webp',
    name: 'Hot Stone & Glow Ritual',
    subtitle: text('Masaje, piedras y facial', 'Massage, stones and facial', 'Massatge, pedres i facial'),
    description: text(
      'Masaje relajante, masaje de piedras calientes y ritual facial Gua Sha.',
      'A relaxing massage, hot stone massage and a gua sha facial ritual.',
      'Massatge relaxant, massatge de pedres calentes i ritual facial Gua Sha.'
    ),
    prices: [price(105, 95)],
  },
  {
    id: 'ultimate-thermal',
    category: 'rituales-combinados',
    section: 'individual',
    image: '/lavin/svc-thermal.webp',
    name: 'Ultimate Thermal Escape',
    subtitle: text('Masaje, piedras y baño', 'Massage, stones and bath', 'Massatge, pedres i bany'),
    description: text(
      'Masaje relajante, piedras calientes y baño privado aromático.',
      'A relaxing massage, hot stones and a private aromatic bath.',
      'Massatge relaxant, pedres calentes i bany privat aromàtic.'
    ),
    prices: [price(null, 99)],
  },
  {
    id: 'couple-escape',
    category: 'rituales-combinados',
    section: 'couple',
    image: '/lavin/svc-couple-escape.webp',
    name: 'Barcelona Couple Escape',
    subtitle: text('Masajes y baño compartido', 'Massages and a shared bath', 'Massatges i bany compartit'),
    description: text(
      'Dos masajes relajantes y un baño aromático compartido.',
      'Two relaxing massages and a shared aromatic bath.',
      'Dos massatges relaxants i un bany aromàtic compartit.'
    ),
    prices: [price(90, 120)],
    perCouple: true,
  },
  {
    id: 'romantic-signature',
    category: 'rituales-combinados',
    section: 'couple',
    image: '/lavin/svc-romantic.webp',
    name: 'LAVIN Romantic Signature',
    subtitle: text('Masajes, piedras y baño', 'Massages, stones and a bath', 'Massatges, pedres i bany'),
    description: text(
      'Dos masajes relajantes, piedras calientes y baño aromático compartido.',
      'Two relaxing massages, hot stones and a shared aromatic bath.',
      'Dos massatges relaxants, pedres calentes i bany aromàtic compartit.'
    ),
    prices: [price(90, 129)],
    perCouple: true,
  },
  {
    id: 'grande-escape',
    category: 'rituales-combinados',
    section: 'couple',
    image: '/lavin/svc-grande.webp',
    name: 'LAVIN Grande Escape for Two',
    subtitle: text('La experiencia ampliada', 'The extended experience', 'L’experiència ampliada'),
    description: text(
      'Una experiencia ampliada que combina masajes relajantes, piedras calientes, ritual facial Gua Sha y baño compartido.',
      'An extended experience combining relaxing massages, hot stones, a gua sha facial ritual and a shared bath.',
      'Una experiència ampliada que combina massatges relaxants, pedres calentes, ritual facial Gua Sha i bany compartit.'
    ),
    prices: [price(120, 189)],
    perCouple: true,
  },
  {
    id: 'sculpt-define',
    category: 'tratamientos-corporales',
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
    category: 'tratamientos-corporales',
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
    category: 'tratamientos-corporales',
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

export function servicesFor(categoryId) {
  return services.filter((service) => service.category === categoryId)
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
