import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { categoryConfig, validation } from '@/lib/constants'
import { formatMonthLabel, getCurrentMonth } from '@/lib/utils'
import type { Category, CategoryBudget, MonthlyBudget } from '@/lib/types'

interface BudgetFormProps {
  currentBudget?: MonthlyBudget
  onSave: (totalLimit: number, categoryBudgets: CategoryBudget[]) => void
}

export const BudgetForm = ({ currentBudget, onSave }: BudgetFormProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [totalLimit, setTotalLimit] = useState(currentBudget?.totalLimit?.toString() ?? '')
  const [categoryLimits, setCategoryLimits] = useState<Record<Category, string>>(
    (Object.keys(categoryConfig) as Category[]).reduce(
      (accumulator, category) => ({
        ...accumulator,
        [category]: currentBudget?.categoryBudgets.find(
          (categoryBudget) => categoryBudget.category === category
        )?.limit?.toString() ?? '',
      }),
      {} as Record<Category, string>
    )
  )
  const [error, setError] = useState('')

  const handleSave = () => {
    const parsedTotal = parseFloat(totalLimit)
    if (!totalLimit || isNaN(parsedTotal) || parsedTotal < validation.totalBudget.min) {
      setError('Enter a valid total budget.')
      return
    }
    const categoryBudgets: CategoryBudget[] = (Object.keys(categoryLimits) as Category[])
      .filter((category) => {
        const value = parseFloat(categoryLimits[category])
        return !isNaN(value) && value >= validation.categoryBudget.min
      })
      .map((category) => ({ category, limit: parseFloat(categoryLimits[category]) }))

    onSave(parsedTotal, categoryBudgets)
    setError('')
    setIsOpen(false)
  }

  const inputStyle = {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    fontFamily: "'DM Sans', sans-serif",
  }

  return (
    <div className="mb-8">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.button
            key="trigger"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => setIsOpen(true)}
            className="w-full py-4 rounded-2xl text-xs tracking-widest uppercase cursor-pointer bg-transparent"
            style={{
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.35)',
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {currentBudget ? '✎ Edit Budget' : '+ Set Budget'}
          </motion.button>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl p-8"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <h2
              className="text-lg font-bold mb-2"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {formatMonthLabel(getCurrentMonth())} Budget
            </h2>
            <p
              className="text-xs mb-6"
              style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'DM Sans', sans-serif" }}
            >
              Category budgets are optional.
            </p>

            <div className="flex flex-col gap-5">
              {/* Total */}
              <div>
                <label
                  className="block text-xs tracking-widest uppercase mb-2"
                  style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Total Monthly Budget (€)
                </label>
                <input
                  autoFocus
                  type="number"
                  value={totalLimit}
                  onChange={(event) => { setTotalLimit(event.target.value); setError('') }}
                  placeholder="e.g. 2000"
                  className="w-full text-sm px-4 py-3 rounded-xl text-white outline-none"
                  style={{ ...inputStyle, borderColor: error ? '#ef4444' : 'rgba(255,255,255,0.1)' }}
                />
                {error && (
                  <p className="text-xs mt-1.5" style={{ color: '#ef4444', fontFamily: "'DM Sans', sans-serif" }}>
                    {error}
                  </p>
                )}
              </div>

              {/* Category budgets */}
              <div>
                <label
                  className="block text-xs tracking-widest uppercase mb-3"
                  style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Category Budgets (€) — Optional
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(Object.keys(categoryConfig) as Category[]).map((category) => {
                    const config = categoryConfig[category]
                    return (
                      <div key={category}>
                        <label
                          className="flex items-center gap-1.5 text-xs mb-1.5"
                          style={{ color: 'rgba(255,255,255,0.35)', fontFamily: "'DM Sans', sans-serif" }}
                        >
                          <span>{config.emoji}</span>
                          <span>{config.label}</span>
                        </label>
                        <input
                          type="number"
                          value={categoryLimits[category]}
                          onChange={(event) =>
                            setCategoryLimits({ ...categoryLimits, [category]: event.target.value })
                          }
                          placeholder="No limit"
                          className="w-full text-sm px-3 py-2.5 rounded-xl text-white outline-none"
                          style={{ ...inputStyle, border: '1px solid rgba(255,255,255,0.08)' }}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSave}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold border-none cursor-pointer"
                  style={{ background: '#FB923C', color: '#0F0F0F', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Save Budget
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-3 rounded-xl text-sm cursor-pointer bg-transparent"
                  style={{
                    color: 'rgba(255,255,255,0.35)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}