import { Router } from 'express'
import { RM } from '../models/RM.js'
import { mapRM } from '../seed/seedData.js'

const router = Router()

router.get('/', async (_req, res) => {
  try {
    const rm = await RM.findOne()
    if (!rm) {
      return res.status(404).json({ message: 'RM not found' })
    }
    res.json(mapRM(rm))
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch RM', error: error.message })
  }
})

export default router
