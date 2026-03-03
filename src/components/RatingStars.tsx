interface RatingStarsProps {
  rating: number
  showValue?: boolean
  className?: string
  starsClassName?: string
  valueClassName?: string
}

export function RatingStars({
  rating,
  showValue = true,
  className = 'flex items-center gap-1 text-sm text-slate-500',
  starsClassName = 'flex items-center gap-0.5 text-amber-400',
  valueClassName = '',
}: RatingStarsProps) {
  const filledStars = Math.round(rating)

  return (
    <div className={className}>
      <div className={starsClassName}>
        {Array.from({ length: 5 }).map((_, index) => (
          <span key={index}>{index < filledStars ? '★' : '☆'}</span>
        ))}
      </div>
      {showValue ? <span className={valueClassName}>({rating.toFixed(1)})</span> : null}
    </div>
  )
}
