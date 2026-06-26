import type { Employee, Remark } from '../types'

type WriteRemarkTabProps = {
  employees: Employee[]
  selectedDate: string
  selectedEmployeeId: string
  score: number
  text: string
  existingRemark?: Remark
  saving?: boolean
  onDateChange: (date: string) => void
  onEmployeeChange: (id: string) => void
  onScoreChange: (score: number) => void
  onTextChange: (text: string) => void
  onSave: (e: React.FormEvent) => void
}

export default function WriteRemarkTab({
  employees,
  selectedDate,
  selectedEmployeeId,
  score,
  text,
  existingRemark,
  saving = false,
  onDateChange,
  onEmployeeChange,
  onScoreChange,
  onTextChange,
  onSave,
}: WriteRemarkTabProps) {
  const selectedEmployee = employees.find((e) => e.id === selectedEmployeeId)

  return (
    <form
      onSubmit={onSave}
      className="rounded-lg border border-gray-200 bg-white p-4"
    >
      <h2 className="mb-4 text-lg font-semibold text-gray-800">Write remark</h2>

      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-sm text-gray-600">Date</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => onDateChange(e.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-gray-600">Employee</label>
          <select
            value={selectedEmployeeId}
            onChange={(e) => onEmployeeChange(e.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
          >
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.name} — {emp.role}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm text-gray-600">Score (1–5)</label>
          <input
            type="number"
            min={1}
            max={5}
            value={score}
            onChange={(e) => onScoreChange(Number(e.target.value))}
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-gray-600">Remark</label>
          <textarea
            value={text}
            onChange={(e) => onTextChange(e.target.value)}
            rows={4}
            placeholder={`Write remark for ${selectedEmployee?.name ?? 'employee'}...`}
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
            required
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {saving ? 'Saving...' : existingRemark ? 'Update remark' : 'Save remark'}
        </button>
      </div>
    </form>
  )
}
