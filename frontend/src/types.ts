export type RM = {
  id: string
  name: string
  department: string
}

export type Employee = {
  id: string
  name: string
  role: string
}

export type Remark = {
  id: string
  employeeId: string
  date: string
  score: number
  text: string
}
