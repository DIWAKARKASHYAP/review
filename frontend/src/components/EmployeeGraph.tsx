import { useMemo } from 'react'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { EMPLOYEE_COLORS, EMPLOYEE_GRAPH_SCORES, GRAPH_DATES } from '../data'
import type { Employee, Remark } from '../types'

type EmployeeGraphProps = {
  employees: Employee[]
  remarks: Remark[]
}

type ChartPoint = {
  date: string
  fullDate: string
  average: number
  [employeeId: string]: string | number
}

function getScore(remarks: Remark[], employeeId: string, date: string, dayIndex: number) {
  const remark = remarks.find((r) => r.employeeId === employeeId && r.date === date)
  if (remark) return remark.score
  return EMPLOYEE_GRAPH_SCORES[employeeId]?.[dayIndex] ?? 3
}

type TooltipEntry = {
  dataKey?: string | number
  name?: string
  value?: number
  color?: string
}

type CustomTooltipProps = {
  active?: boolean
  payload?: TooltipEntry[]
  label?: string
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null

  const averageEntry = payload.find((p) => p.dataKey === 'average')
  const employeeEntries = payload.filter((p) => p.dataKey !== 'average')

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
      <p className="mb-2 text-sm font-semibold text-gray-800">{label}</p>
      <ul className="space-y-1">
        {employeeEntries.map((entry) => (
          <li key={entry.dataKey} className="flex items-center justify-between gap-6 text-sm">
            <span className="flex items-center gap-2 text-gray-600">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              {entry.name}
            </span>
            <span className="font-medium text-gray-900">{entry.value}/5</span>
          </li>
        ))}
      </ul>
      {averageEntry && (
        <p className="mt-2 border-t border-gray-100 pt-2 text-sm font-medium text-gray-800">
          Team avg: {averageEntry.value}/5
        </p>
      )}
    </div>
  )
}

export default function EmployeeGraph({ employees, remarks }: EmployeeGraphProps) {
  const chartData = useMemo<ChartPoint[]>(() => {
    return GRAPH_DATES.map((fullDate, i) => {
      const point: ChartPoint = {
        date: fullDate.slice(5),
        fullDate,
        average: 0,
      }

      let sum = 0
      for (const employee of employees) {
        const score = getScore(remarks, employee.id, fullDate, i)
        point[employee.id] = score
        sum += score
      }
      point.average = Math.round((sum / employees.length) * 10) / 10

      return point
    })
  }, [remarks, employees])

  const employeeAverages = useMemo(() => {
    return employees.map((employee) => {
      const scores = chartData.map((d) => d[employee.id] as number)
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length
      return {
        employee,
        average: Math.round(avg * 10) / 10,
      }
    })
  }, [chartData, employees])

  const teamAverage = useMemo(() => {
    const sum = employeeAverages.reduce((acc, e) => acc + e.average, 0)
    return Math.round((sum / employeeAverages.length) * 10) / 10
  }, [employeeAverages])

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Employee score graph</h2>
          <p className="text-sm text-gray-500">Last 30 days · hover for details</p>
        </div>
        <div className="rounded-lg bg-blue-50 px-4 py-2 text-center">
          <p className="text-xs text-blue-600">Team average</p>
          <p className="text-xl font-bold text-blue-700">{teamAverage}/5</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {employeeAverages.map(({ employee, average }) => (
          <div
            key={employee.id}
            className="rounded-lg border border-gray-100 bg-gray-50 p-3"
          >
            <div className="mb-1 flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: EMPLOYEE_COLORS[employee.id] }}
              />
              <p className="truncate text-xs text-gray-500">{employee.name}</p>
            </div>
            <p className="text-lg font-semibold text-gray-800">{average}/5</p>
            <p className="text-xs text-gray-400">30-day avg</p>
          </div>
        ))}
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: '#9ca3af' }}
              interval={4}
            />
            <YAxis
              domain={[1, 5]}
              ticks={[1, 2, 3, 4, 5]}
              tick={{ fontSize: 11, fill: '#9ca3af' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />

            {employees.map((employee) => (
              <Line
                key={employee.id}
                type="monotone"
                dataKey={employee.id}
                name={employee.name}
                stroke={EMPLOYEE_COLORS[employee.id]}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5 }}
              />
            ))}

            <Line
              type="monotone"
              dataKey="average"
              name="Team average"
              stroke="#64748b"
              strokeWidth={2}
              strokeDasharray="6 4"
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
