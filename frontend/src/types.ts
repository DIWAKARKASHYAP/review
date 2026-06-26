export type Review = {
  id: string
  author: string
  rating: number
  title: string
  body: string
  date: string
}

export type Product = {
  id: string
  name: string
  category: string
  image: string
  averageRating: number
  reviewCount: number
}
