import { Employee } from '../models/Employee.js'
import { Remark } from '../models/Remark.js'
import { RM } from '../models/RM.js'

export const SEED_RM = {
  employeeId: 'rm1',
  name: 'Sarah Johnson',
  department: 'Engineering',
}

export const SEED_EMPLOYEES = [
  { employeeId: 'e1', name: 'John Doe', role: 'Frontend Developer' },
  { employeeId: 'e2', name: 'Jane Smith', role: 'Backend Developer' },
  { employeeId: 'e3', name: 'Mike Lee', role: 'QA Engineer' },
  { employeeId: 'e4', name: 'Emily Chen', role: 'UI Designer' },
]

export const SEED_REMARKS = [
  {
    employeeId: 'e1',
    date: '2026-06-20',
    score: 4,
    text: 'Delivered sprint tasks on time. Good collaboration with the team.',
  },
  {
    employeeId: 'e2',
    date: '2026-06-20',
    score: 5,
    text: 'Excellent API work. Resolved critical bugs quickly.',
  },
  {
    employeeId: 'e3',
    date: '2026-06-20',
    score: 3,
    text: 'Test coverage improved but missed a few edge cases.',
  },
  {
    employeeId: 'e1',
    date: '2026-06-13',
    score: 3,
    text: 'Needed extra support on complex UI tasks.',
  },
  {
    employeeId: 'e2',
    date: '2026-06-13',
    score: 4,
    text: 'Solid backend contributions. Good code reviews.',
  },
  {
    employeeId: 'e4',
    date: '2026-06-13',
    score: 5,
    text: 'Outstanding design work. Mockups were clear and polished.',
  },
  {
    employeeId: 'e1',
    date: '2026-06-06',
    score: 4,
    text: 'Consistent output. Communicates blockers early.',
  },
  {
    employeeId: 'e3',
    date: '2026-06-06',
    score: 4,
    text: 'Regression testing was thorough this week.',
  },
  {
    employeeId: 'e4',
    date: '2026-06-06',
    score: 4,
    text: 'Good design iterations based on feedback.',
  },
]

export async function seedDatabase() {
  const rmCount = await RM.countDocuments()
  if (rmCount === 0) {
    await RM.create(SEED_RM)
    console.log('Seeded RM')
  }

  const employeeCount = await Employee.countDocuments()
  if (employeeCount === 0) {
    await Employee.insertMany(SEED_EMPLOYEES)
    console.log('Seeded employees')
  }

  const remarkCount = await Remark.countDocuments()
  if (remarkCount === 0) {
    await Remark.insertMany(SEED_REMARKS)
    console.log('Seeded remarks')
  }
}

export function mapRemark(doc) {
  return {
    id: doc._id.toString(),
    employeeId: doc.employeeId,
    date: doc.date,
    score: doc.score,
    text: doc.text,
  }
}

export function mapEmployee(doc) {
  return {
    id: doc.employeeId,
    name: doc.name,
    role: doc.role,
  }
}

export function mapRM(doc) {
  return {
    id: doc.employeeId,
    name: doc.name,
    department: doc.department,
  }
}
