import { useState } from 'react'
import type { Review } from '../types'
import StarRating from './StarRating'

type ReviewFormProps = {
  onSubmit: (review: Omit<Review, 'id' | 'date'>) => void
}

export default function ReviewForm({ onSubmit }: ReviewFormProps) {
  const [author, setAuthor] = useState('')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [rating, setRating] = useState(5)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!author.trim() || !title.trim() || !body.trim()) return

    onSubmit({ author: author.trim(), title: title.trim(), body: body.trim(), rating })
    setAuthor('')
    setTitle('')
    setBody('')
    setRating(5)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg backdrop-blur"
    >
      <h2 className="mb-4 text-lg font-semibold text-white">Write a review</h2>

      <div className="space-y-4">
        <div>
          <label htmlFor="author" className="mb-1 block text-sm text-slate-400">
            Your name
          </label>
          <input
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            placeholder="Jane Doe"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-slate-400">Rating</label>
          <StarRating rating={rating} interactive onChange={setRating} />
        </div>

        <div>
          <label htmlFor="title" className="mb-1 block text-sm text-slate-400">
            Title
          </label>
          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            placeholder="Summarize your experience"
            required
          />
        </div>

        <div>
          <label htmlFor="body" className="mb-1 block text-sm text-slate-400">
            Review
          </label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            className="w-full resize-none rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            placeholder="Share details about quality, features, and value..."
            required
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-950"
        >
          Submit review
        </button>
      </div>
    </form>
  )
}
