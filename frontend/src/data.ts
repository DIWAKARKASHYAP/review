import type { Product, Review } from './types'

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    category: 'Audio',
    image: '🎧',
    averageRating: 4.5,
    reviewCount: 128,
  },
  {
    id: '2',
    name: 'Smart Watch Pro',
    category: 'Wearables',
    image: '⌚',
    averageRating: 4.2,
    reviewCount: 89,
  },
  {
    id: '3',
    name: 'Mechanical Keyboard',
    category: 'Accessories',
    image: '⌨️',
    averageRating: 4.8,
    reviewCount: 214,
  },
]

export const initialReviews: Review[] = [
  {
    id: '1',
    author: 'Alex M.',
    rating: 5,
    title: 'Outstanding sound quality',
    body: 'Crystal-clear audio with deep bass. Battery lasts all day and the fit is comfortable for long sessions.',
    date: '2026-03-12',
  },
  {
    id: '2',
    author: 'Jordan K.',
    rating: 4,
    title: 'Great value, minor quirks',
    body: 'Solid build and easy pairing. The touch controls take a day to get used to, but overall very happy.',
    date: '2026-03-08',
  },
  {
    id: '3',
    author: 'Sam R.',
    rating: 5,
    title: 'Best purchase this year',
    body: 'Noise cancellation is top-tier. Commuting has never been this peaceful.',
    date: '2026-02-28',
  },
]
