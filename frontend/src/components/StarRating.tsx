type StarRatingProps = {
  rating: number
  max?: number
  size?: 'sm' | 'md' | 'lg'
  interactive?: boolean
  onChange?: (rating: number) => void
}

const sizeClasses = {
  sm: 'text-sm',
  md: 'text-lg',
  lg: 'text-2xl',
}

export default function StarRating({
  rating,
  max = 5,
  size = 'md',
  interactive = false,
  onChange,
}: StarRatingProps) {
  return (
    <div
      className={`flex gap-0.5 ${sizeClasses[size]} ${interactive ? 'cursor-pointer' : ''}`}
      role={interactive ? 'radiogroup' : 'img'}
      aria-label={`${rating} out of ${max} stars`}
    >
      {Array.from({ length: max }, (_, i) => {
        const filled = i < Math.round(rating)
        return (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            onClick={() => onChange?.(i + 1)}
            className={`transition-colors ${
              interactive ? 'hover:scale-110' : 'pointer-events-none'
            } ${filled ? 'text-amber-400' : 'text-slate-600'}`}
            aria-label={`${i + 1} star${i === 0 ? '' : 's'}`}
          >
            ★
          </button>
        )
      })}
    </div>
  )
}
