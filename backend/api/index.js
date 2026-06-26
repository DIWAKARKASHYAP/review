import app from '../src/app.js'
import { connectDB } from '../src/config/db.js'
import { seedDatabase } from '../src/seed/seedData.js'

let isReady = false

async function prepare() {
  if (isReady) return
  await connectDB()
  await seedDatabase()
  isReady = true
}

export default async function handler(req, res) {
  try {
    await prepare()
    return app(req, res)
  } catch (error) {
    console.error('Serverless handler error:', error.message)
    res.status(500).json({ message: 'Internal server error', error: error.message })
  }
}
