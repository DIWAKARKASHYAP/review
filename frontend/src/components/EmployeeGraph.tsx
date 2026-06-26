import { EMPLOYEES, GRAPH_DATES } from '../data'
import type { Remark } from '../types'

type EmployeeGraphProps = {
  remarks: Remark[]
}

export default function EmployeeGraph({ remarks }: EmployeeGraphProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <h2 className="mb-4 text-lg font-semibold text-gray-800">Employee score graph</h2>

      <div className="space-y-5">
        {EMPLOYEES.map((employee) => (
          <div key={employee.id}>
            <p className="mb-2 text-sm font-medium text-gray-700">{employee.name}</p>
            <div className="flex items-end gap-2">
              {GRAPH_DATES.map((date) => {
                const remark = remarks.find(
                  (r) => r.employeeId === employee.id && r.date === date,
                )
                const score = remark?.score ?? 0
                const height = score * 20

                return (
                  <div key={date} className="flex flex-1 flex-col items-center gap-1">
                    <span className="text-xs text-gray-500">{score || '—'}</span>
                    <div className="flex h-24 w-full items-end justify-center rounded bg-gray-50">
                      <div
                        className={`w-3/4 rounded-t ${score > 0 ? 'bg-blue-500' : 'bg-gray-200'}`}
                        style={{ height: `${height}px` }}
                      />
                    </div>
                    <span className="text-[10px] text-gray-400">
                      {date.slice(5)}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
