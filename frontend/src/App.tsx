import { useEffect, useMemo, useState } from 'react'
import EmployeeGraph from './components/EmployeeGraph'
import ViewByDateTab from './components/ViewByDateTab'
import WriteRemarkTab from './components/WriteRemarkTab'
import { CURRENT_RM, EMPLOYEES, STATIC_REMARKS } from './data'
import type { Remark } from './types'

type Tab = 'write' | 'view' | 'graph'

const TABS: { id: Tab; label: string }[] = [
  { id: 'write', label: 'Write Remark' },
  { id: 'view', label: 'View by Date' },
  { id: 'graph', label: 'Graph' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('view')
  const [remarks, setRemarks] = useState<Remark[]>(STATIC_REMARKS)
  const [selectedDate, setSelectedDate] = useState('2026-06-20')
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(EMPLOYEES[0].id)
  const [score, setScore] = useState(4)
  const [text, setText] = useState('')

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
            selectedDate={selectedDate}
            selectedEmployeeId={selectedEmployeeId}
            score={score}
            text={text}
            existingRemark={existingRemark}
            onDateChange={setSelectedDate}
            onEmployeeChange={setSelectedEmployeeId}
            onScoreChange={setScore}
            onTextChange={setText}
            onSave={handleSave}
          />
        )}

        {activeTab === 'view' && <ViewByDateTab remarks={remarks} />}

        {activeTab === 'graph' && <EmployeeGraph remarks={remarks} />}
      </div>
    </div>
  )
}
