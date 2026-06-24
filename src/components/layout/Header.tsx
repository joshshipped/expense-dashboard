import { motion } from 'framer-motion'
import { formatCurrency, getBudgetColor } from '@/lib/utils'

interface HeaderProps {
  totalSpent: number
  totalBudget: number
}

export const Header = ({ totalSpent, totalBudget }: HeaderProps) => {
  const remaining = totalBudget - totalSpent
  const budgetColor = getBudgetColor(remaining, totalBudget)

  return (
    <header className="border-b border-white/10 px-8 pt-10 pb-8">
      <div className="max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs tracking-widest uppercase mb-4"
          style={{ color: '#FB923C', fontFamily: "'DM Sans', sans-serif" }}
        >
          @josh.shipped
        </motion.p>

        <div className="flex items-end justify-between flex-wrap gap-4">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-bold leading-tight text-white"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(2rem, 4vw, 3rem)',
            }}
          >
            Expense Dashboard
          </motion.h1>

          {totalBudget > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-right"
            >
              <p
                className="text-xs tracking-widest uppercase mb-1"
                style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'DM Sans', sans-serif" }}
              >
                Available
              </p>
              <motion.p
                key={remaining}
                initial={{ opacity: 0.5, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-3xl font-bold"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  color: budgetColor,
                  transition: 'color 0.4s',
                }}
              >
                {formatCurrency(remaining)}
              </motion.p>
            </motion.div>
          )}
        </div>
      </div>
    </header>
  )
}