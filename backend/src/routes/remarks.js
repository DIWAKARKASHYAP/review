import { Router } from 'express'
import { Remark } from '../models/Remark.js'
import { mapRemark } from '../seed/seedData.js'

const router = Router()

router.get('/', async (req, res) => {
  try {
    const { date, days } = req.query
    const filter = {}

    if (date) {
      filter.date = date
    } else if (days) {
      const dayCount = Number(days)
      const end = new Date()
      const start = new Date()
      start.setDate(end.getDate() - (dayCount - 1))

      const toDateString = (value) => value.toISOString().split('T')[0]
      filter.date = {
        $gte: toDateString(start),
        $lte: toDateString(end),
      }
    }

    const remarks = await Remark.find(filter).sort({ date: -1 })
    res.json(remarks.map(mapRemark))
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch remarks', error: error.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const { employeeId, date, score, text } = req.body

    if (!employeeId || !date || score == null || !text?.trim()) {
      return res.status(400).json({ message: 'employeeId, date, score, and text are required' })
    }

    if (score < 1 || score > 5) {
      return res.status(400).json({ message: 'Score must be between 1 and 5' })
    }

    const remark = await Remark.findOneAndUpdate(
      { employeeId, date },
      { employeeId, date, score, text: text.trim() },
      { new: true, upsert: true, runValidators: true },
    )

    res.status(201).json(mapRemark(remark))
  } catch (error) {
    res.status(500).json({ message: 'Failed to save remark', error: error.message })
  }
})

export default router
