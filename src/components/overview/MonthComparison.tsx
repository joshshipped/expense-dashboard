import { motion } from 'framer-motion'
import { categoryConfig } from '@/lib/constants'
import {
  formatCurrency,
  formatMonthLabel,
  getTotalByCategory,
  getTotalForMonth,
  getPercentageChange,
  getCurrentMonth,
  getPreviousMonth,
} from '@/lib/utils'
import type { Category, Expense } from '@/lib/types'

interface MonthComparisonProps {
  expenses: Expense[]
}

export const MonthComparison = ({ expenses }: MonthComparisonProps) => {
  const currentMonth = getCurrentMonth()
  const previousMonth = getPreviousMonth()

  const currentTotal = getTotalForMonth(expenses, currentMonth)
  const previousTotal = getTotalForMonth(expenses, previousMonth)
  const totalChange = getPercentageChange(currentTotal, previousTotal)

  const currentByCategory = getTotalByCategory(expenses, currentMonth)
  const previousByCategory = getTotalByCategory(expenses, previousMonth)

  const allCategories = [
    ...new Set([...Object.keys(currentByCategory), ...Object.keys(previousByCategory)]),
  ] as Category[]

  const isIncrease = totalChange > 0

  return (
    <div
      className="rounded-2xl p-8"
      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
    >
      <h3
        className="text-xs tracking-widest uppercase mb-6"
        style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'DM Sans', sans-serif" }}
      >
        Month Comparison
      </h3>

      {/* Total comparison */}
      <div className="flex justify-between items-end flex-wrap gap-4 mb-8">
        <div>
          <p className="text-xs mb-1" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'DM Sans', sans-serif" }}>
            {formatMonthLabel(currentMonth)}
          </p>
          <p className="text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            {formatCurrency(currentTotal)}
          </p>
        </div>

        <div
          className="px-3 py-1.5 rounded-full text-sm font-medium"
          style={{
            background: isIncrease ? 'rgba(239,68,68,0.1)' : 'rgba(34,197,94,0.1)',
            border: `1px solid ${isIncrease ? 'rgba(239,68,68,0.2)' : 'rgba(34,197,94,0.2)'}`,
            color: isIncrease ? '#ef4444' : '#22c55e',
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {isIncrease ? '▲' : '▼'} {Math.abs(totalChange).toFixed(1)}%
        </div>

        <div className="text-right">
          <p className="text-xs mb-1" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'DM Sans', sans-serif" }}>
            {formatMonthLabel(previousMonth)}
          </p>
          <p className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif", color: 'rgba(255,255,255,0.4)' }}>
            {formatCurrency(previousTotal)}
          </p>
        </div>
      </div>

      {/* Per category */}
      {allCategories.length > 0 && (
        <div className="flex flex-col gap-4">
          {allCategories.map((category) => {
            const currentAmount = currentByCategory[category] ?? 0
            const previousAmount = previousByCategory[category] ?? 0
            const maxAmount = Math.max(currentAmount, previousAmount, 1)
            const categoryChange = getPercentageChange(currentAmount, previousAmount)
            const config = categoryConfig[category]
            const categoryIsIncrease = categoryChange > 0

            return (
              <div key={category}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif" }}>
                    {config.emoji} {config.label}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs" style={{ color: categoryIsIncrease ? '#ef4444' : '#22c55e', fontFamily: "'DM Sans', sans-serif" }}>
                      {categoryIsIncrease ? '▲' : '▼'} {Math.abs(categoryChange).toFixed(0)}%
                    </span>
                    <span className="text-xs" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif" }}>
                      {formatCurrency(currentAmount)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <motion.div
                    animate={{ width: `${(currentAmount / maxAmount) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 60, damping: 18 }}
                    className="h-1 rounded-full"
                    style={{ background: config.color, minWidth: currentAmount > 0 ? '4px' : '0' }}
                  />
                  <motion.div
                    animate={{ width: `${(previousAmount / maxAmount) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 60, damping: 18 }}
                    className="h-1 rounded-full"
                    style={{ background: `${config.color}40`, minWidth: previousAmount > 0 ? '4px' : '0' }}
                  />
                </div>
              </div>
            )
          })}

          <p className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.2)', fontFamily: "'DM Sans', sans-serif" }}>
            Solid = this month · Faded = last month
          </p>
        </div>
      )}
    </div>
  )
}