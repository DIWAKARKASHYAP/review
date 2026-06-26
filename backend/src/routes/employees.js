import { Router } from 'express'
import { Employee } from '../models/Employee.js'
import { mapEmployee } from '../seed/seedData.js'

const router = Router()

router.get('/', async (_req, res) => {
  try {
    const employees = await Employee.find().sort({ name: 1 })
    res.json(employees.map(mapEmployee))
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch employees', error: error.message })
  }
})

export default router
