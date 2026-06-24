import { motion } from 'framer-motion'
import { formatCurrency, formatDate } from '@/lib/utils'
import { categoryConfig } from '@/lib/constants'
import type { Expense } from '@/lib/types'

interface ExpenseItemProps {
  expense: Expense
  onDelete: (id: string) => void
}

export const ExpenseItem = ({ expense, onDelete }: ExpenseItemProps) => {
  const config = categoryConfig[expense.category]

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0, marginBottom: 0, overflow: 'hidden', transition: { duration: 0.22 } }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.005, boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
      className="flex items-center gap-4 px-5 py-4 rounded-2xl mb-2.5"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Category emoji */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
        style={{
          background: `${config.color}18`,
          border: `1px solid ${config.color}30`,
        }}
      >
        {config.emoji}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p
          className="text-sm font-medium text-white truncate"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          {expense.description || config.label}
        </p>
        <p
          className="text-xs mt-0.5"
          style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'DM Sans', sans-serif" }}
        >
          {config.label} · {formatDate(expense.date)}
        </p>
      </div>

      {/* Amount */}
      <p
        className="text-base font-bold text-white shrink-0"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        {formatCurrency(expense.amount)}
      </p>

      {/* Delete */}
      <motion.button
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => onDelete(expense.id)}
        className="text-sm shrink-0 bg-transparent border-none cursor-pointer p-1 leading-none"
        style={{ color: 'rgba(255,255,255,0.2)' }}
        aria-label="Delete expense"
      >
        ✕
      </motion.button>
    </motion.div>
  )
}