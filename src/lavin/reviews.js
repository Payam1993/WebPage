export const googleReviewsUrl = 'https://www.google.com/maps/place/Lavin+Massage+Studio/@41.3929136,2.1722295,17z/data=!4m8!3m7!1s0x12a4a3adcfa4a3bd:0xed1ddb762b4de38a!8m2!3d41.3929136!4d2.1722295!9m1!1b1!16s%2Fg%2F11mdcb99w2'

const exampleReviews = [
  { id: 'example-1', quote: 'The studio is beautifully decorated, and the staff made me feel welcome right away.', language: 'en', rating: 5 },
  { id: 'example-2', quote: 'El masaje fue súper relajante. Salí con una sensación de calma que no había tenido en toda la semana.', language: 'es', rating: 5 },
  { id: 'example-3', quote: 'Ens van tractar amb molta amabilitat. En cap moment vam tenir la sensació que anessin amb presses.', language: 'ca', rating: 5 },
  { id: 'example-4', quote: 'Lo reservamos para nuestro aniversario y fue una forma preciosa de celebrarlo.', language: 'es', rating: 5 },
  { id: 'example-5', quote: 'I went with my partner, and they took great care of us. We both loved the atmosphere.', language: 'en', rating: 5 },
  { id: 'example-6', quote: 'Me regalaron un bono por mi cumpleaños y el masaje me encantó. ¡Qué buen regalo!', language: 'es', rating: 5 },
  { id: 'example-7', quote: 'El personal, encantador, y el espacio, precioso. Volvería sin dudarlo.', language: 'es', rating: 5 },
  { id: 'example-8', quote: 'I really appreciated being asked how much pressure I wanted before the massage started.', language: 'en', rating: 5 },
  { id: 'example-9', quote: 'La llum i la música em van ajudar a desconnectar de seguida.', language: 'ca', rating: 5 },
  { id: 'example-10', quote: 'We booked a couples massage and left already talking about coming back.', language: 'en', rating: 5 },
]

// Add genuine customer reviews here for production, with quote, language, author, and rating.
export const productionReviews = []

export const getReviewFeed = () => {
  if (productionReviews.length) {
    return { example: false, reviews: productionReviews }
  }
  if (exampleReviews.length) {
    return { example: true, reviews: exampleReviews }
  }
  return { example: false, reviews: [] }
}
