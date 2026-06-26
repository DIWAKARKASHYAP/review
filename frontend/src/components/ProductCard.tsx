import type { Product } from '../types'
import StarRating from './StarRating'

type ProductCardProps = {
  product: Product
  selected: boolean
  onSelect: (id: string) => void
}

export default function ProductCard({ product, selected, onSelect }: ProductCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(product.id)}
      className={`w-full rounded-xl border p-4 text-left transition-all ${
        selected
          ? 'border-indigo-500 bg-indigo-500/10 ring-2 ring-indigo-500/40'
          : 'border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/70'
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-800 text-2xl">
          {product.image}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium text-white">{product.name}</p>
          <p className="text-xs text-slate-500">{product.category}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <StarRating rating={product.averageRating} size="sm" />
        <span className="text-xs text-slate-400">{product.reviewCount} reviews</span>
      </div>
    </button>
  )
}
