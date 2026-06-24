import { motion } from 'framer-motion'
import { formatCurrency } from '@/lib/utils'
import { categoryConfig } from '@/lib/constants'
import type { Category } from '@/lib/types'

interface CategoryBudgetBarProps {
  category: Category
  spent: number
  limit: number
}

export const CategoryBudgetBar = ({ category, spent, limit }: CategoryBudgetBarProps) => {
  const config = categoryConfig[category]
  const percentage = Math.min((spent / limit) * 100, 100)
  const isOverBudget = spent > limit
  const barColor = isOverBudget ? '#ef4444' : config.color

  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <span className="text-base">{config.emoji}</span>
          <span
            className="text-sm"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              color: isOverBudget ? '#ef4444' : 'rgba(255,255,255,0.7)',
              fontWeight: isOverBudget ? 500 : 400,
            }}
          >
            {config.label}
          </span>
          {isOverBudget && (
            <span
              className="text-xs px-2 py-0.5 rounded-full"
              style={{
                color: '#ef4444',
                background: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.2)',
                fontFamily: "'DM Sans', sans-serif",
                letterSpacing: '0.04em',
              }}
            >
              Over budget
            </span>
          )}
        </div>
        <span
          className="text-xs"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            color: isOverBudget ? '#ef4444' : 'rgba(255,255,255,0.4)',
          }}
        >
          {formatCurrency(spent)} / {formatCurrency(limit)}
        </span>
      </div>

      <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <motion.div
          animate={{ width: `${percentage}%`, backgroundColor: barColor }}
          transition={{ width: { type: 'spring', stiffness: 60, damping: 18 }, backgroundColor: { duration: 0.4 } }}
          className="h-full rounded-full"
        />
      </div>
    </div>
  )
}