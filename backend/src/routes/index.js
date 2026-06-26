import { Router } from 'express'
import employeeRoutes from './employees.js'
import remarkRoutes from './remarks.js'
import rmRoutes from './rm.js'

const router = Router()

router.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

router.use('/rm', rmRoutes)
router.use('/employees', employeeRoutes)
router.use('/remarks', remarkRoutes)

export default router
