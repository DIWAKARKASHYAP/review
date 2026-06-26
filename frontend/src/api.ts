import type { Employee, Remark, RM } from './types'

export function getBackendUrl(): string {
  return window.BACKEND_URL || 'http://localhost:5000/api'
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${getBackendUrl()}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }))
    throw new Error(error.message || 'Request failed')
  }

  return response.json()
}

export function fetchRM() {
  return request<RM>('/rm')
}

export function fetchEmployees() {
  return request<Employee[]>('/employees')
}

export function fetchRemarks(params?: { date?: string; days?: number }) {
  const search = new URLSearchParams()
  if (params?.date) search.set('date', params.date)
  if (params?.days) search.set('days', String(params.days))
  const query = search.toString()
  return request<Remark[]>(`/remarks${query ? `?${query}` : ''}`)
}

export function saveRemark(data: {
  employeeId: string
  date: string
  score: number
  text: string
}) {
  return request<Remark>('/remarks', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}
