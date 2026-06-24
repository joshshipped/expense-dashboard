import { motion } from 'framer-motion'
import { DonutChart } from '@/components/charts/DonutChart'
import { MonthComparison } from './MonthComparison'
import { getTotalByCategory, getTotalForMonth, formatCurrency, getCurrentMonth } from '@/lib/utils'
import type { Expense, MonthlyBudget } from '@/lib/types'

interface MonthlyOverviewProps {
  expenses: Expense[]
  currentBudget?: MonthlyBudget
}

export const MonthlyOverview = ({ expenses, currentBudget }: MonthlyOverviewProps) => {
  const currentMonth = getCurrentMonth()
  const totalsByCategory = getTotalByCategory(expenses, currentMonth)
  const totalSpent = getTotalForMonth(expenses, currentMonth)
  const remaining = (currentBudget?.totalLimit ?? 0) - totalSpent

  return (
    <div className="flex flex-col gap-6">
      {/* Donut chart card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-2xl p-8"
        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        <div className="flex justify-between items-center flex-wrap gap-2 mb-6">
          <h3
            className="text-xs tracking-widest uppercase"
            style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'DM Sans', sans-serif" }}
          >
            This Month
          </h3>
          <div className="flex gap-6">
            {[
              { label: 'Spent', value: totalSpent },
              ...(currentBudget ? [{ label: 'Remaining', value: remaining }] : []),
            ].map(({ label, value }) => (
              <div key={label} className="text-right">
                <p
                  className="text-xs uppercase tracking-widest mb-1"
                  style={{ color: 'rgba(255,255,255,0.25)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  {label}
                </p>
                <motion.p
                  key={value}
                  initial={{ opacity: 0.5, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xl font-bold"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    color: label === 'Remaining'
                      ? remaining >= 0 ? '#22c55e' : '#ef4444'
                      : '#FFFFFF',
                  }}
                >
                  {formatCurrency(value)}
                </motion.p>
              </div>
            ))}
          </div>
        </div>

        <DonutChart totalsByCategory={totalsByCategory} />
      </motion.div>

      {/* Month comparison */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <MonthComparison expenses={expenses} />
      </motion.div>
    </div>
  )
}