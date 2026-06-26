import { useMemo, useState } from 'react'
import ProductCard from './components/ProductCard'
import ReviewCard from './components/ReviewCard'
import ReviewForm from './components/ReviewForm'
import StarRating from './components/StarRating'
import { initialReviews, products } from './data'
import type { Review } from './types'

export default function App() {
  const [selectedProductId, setSelectedProductId] = useState(products[0].id)
  const [reviews, setReviews] = useState<Review[]>(initialReviews)

  const selectedProduct = products.find((p) => p.id === selectedProductId)!

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0)
    return Math.round((sum / reviews.length) * 10) / 10
  }, [reviews])

  function handleAddReview(data: Omit<Review, 'id' | 'date'>) {
    const newReview: Review = {
      ...data,
      id: crypto.randomUUID(),
      date: new Date().toISOString().split('T')[0],
    }
    setReviews((prev) => [newReview, ...prev])
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950" />

      <header className="relative border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-indigo-400">
              GATP
            </p>
            <h1 className="text-2xl font-bold text-white">Product Reviews</h1>
          </div>
          <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-400">
            {reviews.length} reviews
          </span>
        </div>
      </header>

      <main className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="space-y-3">
            <h2 className="text-sm font-medium uppercase tracking-wide text-slate-500">
              Products
            </h2>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                selected={product.id === selectedProductId}
                onSelect={setSelectedProductId}
              />
            ))}
          </aside>

          <section className="space-y-6">
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-800 text-4xl">
                  {selectedProduct.image}
                </span>
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedProduct.name}</h2>
                  <p className="text-sm text-slate-400">{selectedProduct.category}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <StarRating rating={averageRating} />
                    <span className="text-sm text-slate-400">
                      {averageRating} · {reviews.length} reviews
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <ReviewForm onSubmit={handleAddReview} />

              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-white">Recent reviews</h2>
                {reviews.length === 0 ? (
                  <p className="text-sm text-slate-500">No reviews yet. Be the first!</p>
                ) : (
                  reviews.map((review) => <ReviewCard key={review.id} review={review} />)
                )}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
