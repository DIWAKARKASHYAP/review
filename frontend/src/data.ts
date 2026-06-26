import type { Employee, Remark, RM } from './types'

export const CURRENT_RM: RM = {
  id: 'rm1',
  name: 'Sarah Johnson',
  department: 'Engineering',
}

export const EMPLOYEES: Employee[] = [
  { id: 'e1', name: 'John Doe', role: 'Frontend Developer' },
  { id: 'e2', name: 'Jane Smith', role: 'Backend Developer' },
  { id: 'e3', name: 'Mike Lee', role: 'QA Engineer' },
  { id: 'e4', name: 'Emily Chen', role: 'UI Designer' },
]

export const STATIC_REMARKS: Remark[] = [
  {
    id: 'r1',
    employeeId: 'e1',
    date: '2026-06-20',
    score: 4,
    text: 'Delivered sprint tasks on time. Good collaboration with the team.',
  },
  {
    id: 'r2',
    employeeId: 'e2',
    date: '2026-06-20',
    score: 5,
    text: 'Excellent API work. Resolved critical bugs quickly.',
  },
  {
    id: 'r3',
    employeeId: 'e3',
    date: '2026-06-20',
    score: 3,
    text: 'Test coverage improved but missed a few edge cases.',
  },
  {
    id: 'r4',
    employeeId: 'e1',
    date: '2026-06-13',
    score: 3,
    text: 'Needed extra support on complex UI tasks.',
  },
  {
    id: 'r5',
    employeeId: 'e2',
    date: '2026-06-13',
    score: 4,
    text: 'Solid backend contributions. Good code reviews.',
  },
  {
    id: 'r6',
    employeeId: 'e4',
    date: '2026-06-13',
    score: 5,
    text: 'Outstanding design work. Mockups were clear and polished.',
  },
  {
    id: 'r7',
    employeeId: 'e1',
    date: '2026-06-06',
    score: 4,
    text: 'Consistent output. Communicates blockers early.',
  },
  {
    id: 'r8',
    employeeId: 'e3',
    date: '2026-06-06',
    score: 4,
    text: 'Regression testing was thorough this week.',
  },
  {
    id: 'r9',
    employeeId: 'e4',
    date: '2026-06-06',
    score: 4,
    text: 'Good design iterations based on feedback.',
  },
]

export const GRAPH_DATES = ['2026-06-06', '2026-06-13', '2026-06-20']
