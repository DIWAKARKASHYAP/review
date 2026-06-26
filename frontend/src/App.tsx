import { useEffect, useMemo, useState } from 'react'
import { fetchEmployees, fetchRM, fetchRemarks, saveRemark } from './api'
import EmployeeGraph from './components/EmployeeGraph'
import ViewByDateTab from './components/ViewByDateTab'
import WriteRemarkTab from './components/WriteRemarkTab'
import type { Employee, Remark, RM } from './types'

type Tab = 'write' | 'view' | 'graph'

const TABS: { id: Tab; label: string }[] = [
  { id: 'write', label: 'Write Remark' },
  { id: 'view', label: 'View by Date' },
  { id: 'graph', label: 'Graph' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('view')
  const [rm, setRm] = useState<RM | null>(null)
  const [employees, setEmployees] = useState<Employee[]>([])
  const [remarks, setRemarks] = useState<Remark[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const [selectedDate, setSelectedDate] = useState('2026-06-20')
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('')
  const [score, setScore] = useState(4)
  const [text, setText] = useState('')

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true)
        setError('')
        const [rmData, employeeData, remarkData] = await Promise.all([
          fetchRM(),
          fetchEmployees(),
          fetchRemarks(),
        ])
        setRm(rmData)
        setEmployees(employeeData)
        setRemarks(remarkData)
        setSelectedEmployeeId(employeeData[0]?.id ?? '')
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load data')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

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

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!text.trim() || !selectedEmployeeId) return

    try {
      setSaving(true)
      setError('')
      const saved = await saveRemark({
        employeeId: selectedEmployeeId,
        date: selectedDate,
        score,
        text: text.trim(),
      })

      setRemarks((prev) => {
        const index = prev.findIndex(
          (r) => r.employeeId === selectedEmployeeId && r.date === selectedDate,
        )
        if (index >= 0) {
          const updated = [...prev]
          updated[index] = saved
          return updated
        }
        return [saved, ...prev]
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save remark')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 text-gray-600">
        Loading...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="rounded-lg border border-gray-200 bg-white p-4">
          <h1 className="text-xl font-bold text-gray-900">Employee Remark System</h1>
          <p className="mt-1 text-sm text-gray-600">
            RM: {rm?.name ?? '—'} · {rm?.department ?? '—'}
          </p>
        </header>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="rounded-lg border border-gray-200 bg-white p-1">
          <nav className="flex gap-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {activeTab === 'write' && (
          <WriteRemarkTab
            employees={employees}
            selectedDate={selectedDate}
            selectedEmployeeId={selectedEmployeeId}
            score={score}
            text={text}
            existingRemark={existingRemark}
            saving={saving}
            onDateChange={setSelectedDate}
            onEmployeeChange={setSelectedEmployeeId}
            onScoreChange={setScore}
            onTextChange={setText}
            onSave={handleSave}
          />
        )}

        {activeTab === 'view' && (
          <ViewByDateTab employees={employees} remarks={remarks} />
        )}

        {activeTab === 'graph' && (
          <EmployeeGraph employees={employees} remarks={remarks} />
        )}
      </div>
    </div>
  )
}
