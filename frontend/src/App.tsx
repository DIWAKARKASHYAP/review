import { useEffect, useMemo, useState } from 'react'
import EmployeeGraph from './components/EmployeeGraph'
import { CURRENT_RM, EMPLOYEES, STATIC_REMARKS } from './data'
import type { Remark } from './types'

export default function App() {
  const [remarks, setRemarks] = useState<Remark[]>(STATIC_REMARKS)
  const [selectedDate, setSelectedDate] = useState('2026-06-20')
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(EMPLOYEES[0].id)
  const [score, setScore] = useState(4)
  const [text, setText] = useState('')

  const selectedEmployee = EMPLOYEES.find((e) => e.id === selectedEmployeeId)!

  const remarksForDate = useMemo(
    () => remarks.filter((r) => r.date === selectedDate),
    [remarks, selectedDate],
  )

  const existingRemark = useMemo(
    () =>
      remarks.find(
        (r) => r.employeeId === selectedEmployeeId && r.date === selectedDate,
      ),
    [remarks, selectedEmployeeId, selectedDate],
  )

  useEffect(() => {
    const found = remarks.find(
      (r) => r.employeeId === selectedEmployeeId && r.date === selectedDate,
    )
    setScore(found?.score ?? 4)
    setText(found?.text ?? '')
  }, [remarks, selectedEmployeeId, selectedDate])

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!text.trim()) return

    setRemarks((prev) => {
      const index = prev.findIndex(
        (r) => r.employeeId === selectedEmployeeId && r.date === selectedDate,
      )

      if (index >= 0) {
        const updated = [...prev]
        updated[index] = { ...updated[index], score, text: text.trim() }
        return updated
      }

      return [
        ...prev,
        {
          id: `r${Date.now()}`,
          employeeId: selectedEmployeeId,
          date: selectedDate,
          score,
          text: text.trim(),
        },
      ]
    })
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="rounded-lg border border-gray-200 bg-white p-4">
          <h1 className="text-xl font-bold text-gray-900">Employee Remark System</h1>
          <p className="mt-1 text-sm text-gray-600">
            RM: {CURRENT_RM.name} · {CURRENT_RM.department}
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <form
            onSubmit={handleSave}
            className="rounded-lg border border-gray-200 bg-white p-4"
          >
            <h2 className="mb-4 text-lg font-semibold text-gray-800">Write remark</h2>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-sm text-gray-600">Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm text-gray-600">Employee</label>
                <select
                  value={selectedEmployeeId}
                  onChange={(e) => setSelectedEmployeeId(e.target.value)}
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                >
                  {EMPLOYEES.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} — {emp.role}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm text-gray-600">
                  Score (1–5)
                </label>
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={score}
                  onChange={(e) => setScore(Number(e.target.value))}
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm text-gray-600">Remark</label>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  rows={4}
                  placeholder={`Write remark for ${selectedEmployee.name}...`}
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                {existingRemark ? 'Update remark' : 'Save remark'}
              </button>
            </div>
          </form>

          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <h2 className="mb-4 text-lg font-semibold text-gray-800">
              Remarks on {selectedDate}
            </h2>

            {remarksForDate.length === 0 ? (
              <p className="text-sm text-gray-500">No remarks for this date.</p>
            ) : (
              <ul className="space-y-3">
                {remarksForDate.map((remark) => {
                  const employee = EMPLOYEES.find((e) => e.id === remark.employeeId)
                  return (
                    <li
                      key={remark.id}
                      className="rounded border border-gray-100 bg-gray-50 p-3"
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-gray-800">{employee?.name}</p>
                        <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                          Score: {remark.score}/5
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-gray-600">{remark.text}</p>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>

        <EmployeeGraph remarks={remarks} />
      </div>
    </div>
  )
}
