import { motion, AnimatePresence } from 'framer-motion'
import { CategoryBudgetBar } from './CategoryBudgetBar'
import { BudgetForm } from './BudgetForm'
import { formatCurrency, getBudgetColor, getTotalByCategory, getCurrentMonth } from '@/lib/utils'
import type { CategoryBudget, Expense, MonthlyBudget } from '@/lib/types'
import { categoryConfig } from '@/lib/constants'

interface BudgetOverviewProps {
  expenses: Expense[]
  currentBudget?: MonthlyBudget
  onSaveBudget: (totalLimit: number, categoryBudgets: CategoryBudget[]) => void
}

export const BudgetOverview = ({ expenses, currentBudget, onSaveBudget }: BudgetOverviewProps) => {
  const currentMonth = getCurrentMonth()
  const totalsByCategory = getTotalByCategory(expenses, currentMonth)
  const totalSpent = Object.values(totalsByCategory).reduce((sum, amount) => sum + amount, 0)
  const remaining = (currentBudget?.totalLimit ?? 0) - totalSpent
  const budgetColor = getBudgetColor(remaining, currentBudget?.totalLimit ?? 0)

  const isTotalOverBudget = currentBudget && totalSpent > currentBudget.totalLimit
  const overBudgetCategories = currentBudget?.categoryBudgets.filter(
    (categoryBudget) => (totalsByCategory[categoryBudget.category] ?? 0) > categoryBudget.limit
  ) ?? []

  const hasAnyWarning = isTotalOverBudget || overBudgetCategories.length > 0

  return (
    <div>
      <BudgetForm currentBudget={currentBudget} onSave={onSaveBudget} />

      {currentBudget ? (
        <div className="flex flex-col gap-6">

          {/* Inline warning */}
          <AnimatePresence>
            {hasAnyWarning && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl px-5 py-4 flex flex-col gap-2"
                style={{
                  background: 'rgba(239,68,68,0.06)',
                  border: '1px solid rgba(239,68,68,0.2)',
                }}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-5 h-5 rounded-full flex justify-center text-xs shrink-0"
                    style={{ background: 'rgba(239,68,68,0.15)', color: '#ef4444' }}
                  >
                    ⚠
                  </span>
                  <p
                    className="text-sm font-medium"
                    style={{ color: '#ef4444', fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Budget exceeded
                  </p>
                </div>

                <div className="flex flex-col gap-1 pl-7">
                  {isTotalOverBudget && (
                    <p
                      className="text-xs"
                      style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Total budget exceeded by{' '}
                      <span style={{ color: '#ef4444' }}>
                        {formatCurrency(totalSpent - currentBudget.totalLimit)}
                      </span>
                    </p>
                  )}
                  {overBudgetCategories.map((categoryBudget) => (
                    <p
                      key={categoryBudget.category}
                      className="text-xs"
                      style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {categoryConfig[categoryBudget.category].emoji} {categoryConfig[categoryBudget.category].label} exceeded by{' '}
                      <span style={{ color: '#ef4444' }}>
                        {formatCurrency(
                          (totalsByCategory[categoryBudget.category] ?? 0) - categoryBudget.limit
                        )}
                      </span>
                    </p>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Total card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl p-8"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div className="grid grid-cols-3 gap-6">
              {[
                { label: 'Budget', value: formatCurrency(currentBudget.totalLimit), color: '#FFFFFF' },
                { label: 'Spent', value: formatCurrency(totalSpent), color: '#FFFFFF', animate: totalSpent },
                { label: 'Available', value: formatCurrency(remaining), color: budgetColor, animate: remaining },
              ].map(({ label, value, color, animate }) => (
                <div key={label}>
                  <p
                    className="text-xs tracking-widest uppercase mb-2"
                    style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {label}
                  </p>
                  <motion.p
                    key={animate}
                    initial={animate !== undefined ? { opacity: 0.5, y: -4 } : undefined}
                    animate={animate !== undefined ? { opacity: 1, y: 0 } : undefined}
                    className="text-2xl font-bold"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      color,
                      transition: 'color 0.4s',
                    }}
                  >
                    {value}
                  </motion.p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Category budgets */}
          {currentBudget.categoryBudgets.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="rounded-2xl p-8"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <h3
                className="text-xs tracking-widest uppercase mb-6"
                style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'DM Sans', sans-serif" }}
              >
                Category Budgets
              </h3>
              {currentBudget.categoryBudgets.map((categoryBudget) => (
                <CategoryBudgetBar
                  key={categoryBudget.category}
                  category={categoryBudget.category}
                  spent={totalsByCategory[categoryBudget.category] ?? 0}
                  limit={categoryBudget.limit}
                />
              ))}
            </motion.div>
          )}
        </div>
      ) : (
        <p
          className="text-center py-12 text-sm"
          style={{ color: 'rgba(255,255,255,0.2)', fontFamily: "'DM Sans', sans-serif" }}
        >
          No budget set for this month.
        </p>
      )}
    </div>
  )
}