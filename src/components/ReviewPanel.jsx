import { useEffect, useId, useRef, useState } from 'react'
import { getReviewFeed, googleReviewsUrl } from '../lavin/reviews'

const ReviewPanel = ({ copy, language }) => {
  const feed = getReviewFeed()
  const reviews = feed.reviews
  const labelId = useId()
  const panelRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [focused, setFocused] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      if (media.matches) setPaused(true)
    }
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  const stopped = paused || hovering || focused || reviews.length < 2

  useEffect(() => {
    if (stopped) return undefined
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % reviews.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [stopped, reviews.length])

  const current = reviews[index]
  const showOriginalNote = current?.language && current.language !== language && !current.translated
  const originalNote = showOriginalNote ? copy.home.reviewsOriginal[current.language] : ''

  return (
    <aside
      ref={panelRef}
      className={`review-panel${reviews.length ? '' : ' is-empty'}`}
      aria-labelledby={reviews.length ? labelId : undefined}
      aria-label={reviews.length ? undefined : copy.home.reviewsGoogle}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!panelRef.current?.contains(event.relatedTarget)) setFocused(false)
      }}
    >
      {reviews.length > 0 && <h2 id={labelId}>{copy.home.reviewsTitle}</h2>}

      {reviews.length > 0 && (
        <>
          {current?.rating ? (
            <p className="review-stars" aria-label={copy.home.reviewsRating.replace('{rating}', current.rating)}>
              {Array.from({ length: current.rating }, (_, starIndex) => (
                <span key={starIndex} aria-hidden="true">★</span>
              ))}
            </p>
          ) : null}

          <div className="review-quotes" aria-live={stopped ? 'polite' : 'off'}>
            {reviews.map((review, reviewIndex) => (
              <blockquote
                key={review.id}
                className={reviewIndex === index ? 'is-active' : ''}
                aria-hidden={reviewIndex !== index}
                inert={reviewIndex !== index ? '' : undefined}
              >
                <p>“{review.translated && language !== review.language ? review.translated[language] || review.quote : review.quote}”</p>
                {review.author ? <footer>{review.author}</footer> : null}
              </blockquote>
            ))}
          </div>

          <p className={`review-original${showOriginalNote ? '' : ' is-empty'}`}>{originalNote || '\u00a0'}</p>
          {feed.example ? <p className="review-example">{copy.home.reviewsExample}</p> : null}
        </>
      )}

      <a className="review-google" href={googleReviewsUrl} target="_blank" rel="noopener noreferrer">
        <span className="review-google-mark" aria-hidden="true">G</span>
        {copy.home.reviewsGoogle}
      </a>
    </aside>
  )
}

export default ReviewPanel
