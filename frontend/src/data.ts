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

// Last 30 days ending 2026-06-20
export const GRAPH_DATES: string[] = [
  '2026-05-22', '2026-05-23', '2026-05-24', '2026-05-25', '2026-05-26',
  '2026-05-27', '2026-05-28', '2026-05-29', '2026-05-30', '2026-05-31',
  '2026-06-01', '2026-06-02', '2026-06-03', '2026-06-04', '2026-06-05',
  '2026-06-06', '2026-06-07', '2026-06-08', '2026-06-09', '2026-06-10',
  '2026-06-11', '2026-06-12', '2026-06-13', '2026-06-14', '2026-06-15',
  '2026-06-16', '2026-06-17', '2026-06-18', '2026-06-19', '2026-06-20',
]

// Static daily scores (1–5) per employee for the 30-day graph
export const EMPLOYEE_GRAPH_SCORES: Record<string, number[]> = {
  e1: [3, 3, 4, 3, 4, 4, 3, 4, 4, 3, 4, 4, 3, 4, 4, 4, 3, 4, 4, 3, 4, 4, 3, 4, 4, 3, 4, 4, 4, 4],
  e2: [4, 4, 4, 5, 4, 4, 5, 4, 4, 5, 4, 4, 5, 4, 4, 4, 4, 5, 4, 4, 5, 4, 4, 4, 5, 4, 4, 5, 4, 5],
  e3: [3, 3, 3, 4, 3, 3, 4, 3, 3, 4, 3, 3, 4, 3, 3, 4, 3, 3, 4, 3, 3, 4, 3, 3, 4, 3, 3, 3, 3, 3],
  e4: [4, 4, 4, 4, 5, 4, 4, 4, 5, 4, 4, 4, 5, 4, 4, 4, 4, 5, 4, 4, 4, 5, 5, 4, 4, 4, 5, 4, 4, 4],
}

export const EMPLOYEE_COLORS: Record<string, string> = {
  e1: '#3b82f6',
  e2: '#22c55e',
  e3: '#f97316',
  e4: '#a855f7',
}
