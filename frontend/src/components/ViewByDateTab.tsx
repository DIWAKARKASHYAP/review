import { useMemo, useState } from 'react'
import type { Employee, Remark } from '../types'

type ViewByDateTabProps = {
  employees: Employee[]
  remarks: Remark[]
}

export default function ViewByDateTab({ employees, remarks }: ViewByDateTabProps) {
  const [viewDate, setViewDate] = useState('2026-06-20')

  const remarksForDate = useMemo(
    () => remarks.filter((r) => r.date === viewDate),
    [remarks, viewDate],
  )

  const employeesWithoutRemark = employees.filter(
    (emp) => !remarksForDate.some((r) => r.employeeId === emp.id),
  )

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <h2 className="mb-4 text-lg font-semibold text-gray-800">View remarks by date</h2>

      <div className="mb-6">
        <label className="mb-1 block text-sm text-gray-600">Select date</label>
        <input
          type="date"
          value={viewDate}
          onChange={(e) => setViewDate(e.target.value)}
          className="w-full max-w-xs rounded border border-gray-300 px-3 py-2 text-sm"
        />
      </div>

      <p className="mb-4 text-sm text-gray-500">
        {remarksForDate.length} remark{remarksForDate.length !== 1 ? 's' : ''} on{' '}
        <span className="font-medium text-gray-700">{viewDate}</span>
      </p>

      {remarksForDate.length === 0 ? (
        <p className="rounded border border-dashed border-gray-200 bg-gray-50 p-6 text-center text-sm text-gray-500">
          No remarks found for this date.
        </p>
      ) : (
        <ul className="space-y-3">
          {remarksForDate.map((remark) => {
            const employee = employees.find((e) => e.id === remark.employeeId)
            return (
              <li
                key={remark.id}
                className="rounded border border-gray-100 bg-gray-50 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-800">{employee?.name}</p>
                    <p className="text-xs text-gray-500">{employee?.role}</p>
                  </div>
                  <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                    Score: {remark.score}/5
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-600">{remark.text}</p>
              </li>
            )
          })}
        </ul>
      )}

      {employeesWithoutRemark.length > 0 && (
        <div className="mt-6 border-t border-gray-100 pt-4">
          <p className="mb-2 text-sm font-medium text-gray-600">No remark yet</p>
          <ul className="flex flex-wrap gap-2">
            {employeesWithoutRemark.map((emp) => (
              <li
                key={emp.id}
                className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
              >
                {emp.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
