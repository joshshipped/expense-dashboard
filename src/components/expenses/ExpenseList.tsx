import { AnimatePresence, motion } from 'framer-motion'
import { ExpenseItem } from './ExpenseItem'
import { AddExpenseForm } from './AddExpenseForm'
import { getExpensesForMonth, formatMonthLabel, getCurrentMonth } from '@/lib/utils'
import type { Expense } from '@/lib/types'

interface ExpenseListProps {
  expenses: Expense[]
  onAdd: (expense: Omit<Expense, 'id'>) => void
  onDelete: (id: string) => void
  onExport: () => void
  onImport: (file: File) => void
}

export const ExpenseList = ({ expenses, onAdd, onDelete, onExport, onImport }: ExpenseListProps) => {
  const currentMonth = getCurrentMonth()
  const currentMonthExpenses = getExpensesForMonth(expenses, currentMonth)

  const handleImportClick = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = (event) => {
      const file = (event.target as HTMLInputElement).files?.[0]
      if (file) onImport(file)
    }
    input.click()
  }

  return (
    <div>
      <AddExpenseForm onAdd={onAdd} />

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-5">
        <p
          className="text-xs"
          style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'DM Sans', sans-serif", letterSpacing: '0.06em' }}
        >
          {formatMonthLabel(currentMonth)} · {currentMonthExpenses.length} expense{currentMonthExpenses.length !== 1 ? 's' : ''}
        </p>
        <div className="flex gap-3">
          {(['Import', 'Export'] as const).map((action) => (
            <button
              key={action}
              onClick={action === 'Import' ? handleImportClick : onExport}
              className="text-xs px-3 py-1.5 rounded-lg bg-transparent cursor-pointer"
              style={{
                color: 'rgba(255,255,255,0.3)',
                border: '1px solid rgba(255,255,255,0.08)',
                fontFamily: "'DM Sans', sans-serif",
                letterSpacing: '0.06em',
              }}
            >
              {action}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <AnimatePresence mode="popLayout">
        {currentMonthExpenses.length === 0 ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 text-sm"
            style={{ color: 'rgba(255,255,255,0.2)', fontFamily: "'DM Sans', sans-serif" }}
          >
            No expenses this month.
          </motion.p>
        ) : (
          currentMonthExpenses.map((expense) => (
            <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete} />
          ))
        )}
      </AnimatePresence>
    </div>
  )
}