import { useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { Navigation } from '@/components/layout/Navigation'
import { ExpenseList } from '@/components/expenses/ExpenseList'
import { BudgetOverview } from '@/components/budget/BudgetOverview'
import { MonthlyOverview } from '@/components/overview/MonthlyOverview'
import { BudgetWarningToast } from '@/components/budget/BudgetWarningToast'
import { useExpenses } from '@/lib/hooks/useExpenses'
import { useBudget } from '@/lib/hooks/useBudget'
import { getTotalForMonth, getTotalByCategory, getCurrentMonth } from '@/lib/utils'
import type { Expense, View } from '@/lib/types'
import { categoryConfig } from '@/lib/constants'

export default function App() {
  const [activeView, setActiveView] = useState<View>('overview')
  const [warningMessage, setWarningMessage] = useState<string | null>(null)

  const { expenses, addExpense, deleteExpense, exportExpenses, importExpenses } = useExpenses()
  const { getBudgetForMonth, setMonthlyBudget } = useBudget()

  const currentMonth = getCurrentMonth()
  const currentBudget = getBudgetForMonth(currentMonth)
  const totalSpent = getTotalForMonth(expenses, currentMonth)

  const handleAddExpense = useCallback((expense: Omit<Expense, 'id'>) => {
    addExpense(expense)

    if (!currentBudget) return

    // Check after adding the new expense
    const updatedTotalSpent = totalSpent + expense.amount
    const updatedTotalsByCategory = getTotalByCategory(
      [...expenses, { ...expense, id: 'temp' }],
      currentMonth
    )

    const warnings: string[] = []

    // Total budget check
    if (updatedTotalSpent > currentBudget.totalLimit) {
      warnings.push('Total budget exceeded')
    }

    // Category budget checks
    currentBudget.categoryBudgets.forEach((categoryBudget) => {
      const categorySpent = updatedTotalsByCategory[categoryBudget.category] ?? 0
      const previousCategorySpent = getTotalByCategory(expenses, currentMonth)[categoryBudget.category] ?? 0

      // Only warn if this expense caused the category to go over
      if (categorySpent > categoryBudget.limit && previousCategorySpent <= categoryBudget.limit) {
        const { emoji, label } = categoryConfig[categoryBudget.category]
        warnings.push(`${emoji} ${label} budget exceeded`)
      }
    })

    if (warnings.length > 0) {
      setWarningMessage(warnings.join(' · '))
    }
  }, [addExpense, currentBudget, currentMonth, expenses, totalSpent])

  return (
    <div className="min-h-screen text-white" style={{ background: '#0F0F0F' }}>

      {/* Top line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
        className="h-px origin-left"
        style={{ background: 'rgba(255,255,255,0.15)' }}
      />

      <Header totalSpent={totalSpent} totalBudget={currentBudget?.totalLimit ?? 0} />
      <Navigation activeView={activeView} onNavigate={setActiveView} />

      <main className="max-w-3xl mx-auto px-8 py-10 pb-20">
        <AnimatePresence mode="wait">
          {activeView === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <MonthlyOverview expenses={expenses} currentBudget={currentBudget} />
            </motion.div>
          )}

          {activeView === 'expenses' && (
            <motion.div
              key="expenses"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <ExpenseList
                expenses={expenses}
                onAdd={handleAddExpense}
                onDelete={deleteExpense}
                onExport={exportExpenses}
                onImport={importExpenses}
              />
            </motion.div>
          )}

          {activeView === 'budget' && (
            <motion.div
              key="budget"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <BudgetOverview
                expenses={expenses}
                currentBudget={currentBudget}
                onSaveBudget={setMonthlyBudget}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease: 'easeInOut', delay: 0.2 }}
        className="h-px origin-left fixed bottom-0 left-0 right-0"
        style={{ background: 'rgba(255,255,255,0.15)' }}
      />

      {/* Budget warning toast */}
      <BudgetWarningToast
        message={warningMessage}
        onDismiss={() => setWarningMessage(null)}
      />
    </div>
  )
}