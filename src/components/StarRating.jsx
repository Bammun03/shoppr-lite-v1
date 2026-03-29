import { getRatingStars } from '../utils/helpers'

export default function StarRating({ rating = 0, size = 14, showValue = false }) {
  const stars = getRatingStars(rating)

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
      <div style={{ display: 'flex', gap: '2px' }}>
        {stars.map((type, i) => (
          <StarIcon key={i} type={type} size={size} />
        ))}
      </div>
      {showValue && (
        <span style={{ fontSize: size - 2, fontWeight: 600, color: 'var(--g4)', marginLeft: 2 }}>
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  )
}

function StarIcon({ type, size }) {
  const fill   = type === 'empty' ? 'none' : '#F59E0B'
  const stroke = '#F59E0B'
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {type === 'half' ? (
        <>
          <defs>
            <clipPath id="half-clip">
              <rect x="0" y="0" width="12" height="24" />
            </clipPath>
          </defs>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="none" />
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#F59E0B" clipPath="url(#half-clip)" />
        </>
      ) : (
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      )}
    </svg>
  )
}
