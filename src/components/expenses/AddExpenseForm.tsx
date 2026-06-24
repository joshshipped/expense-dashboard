import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Category, Expense } from '@/lib/types'
import { categoryConfig, validation } from '@/lib/constants'

interface AddExpenseFormProps {
  onAdd: (expense: Omit<Expense, 'id'>) => void
}

const today = new Date().toISOString().split('T')[0]

const defaultFormState = {
  amount: '',
  category: 'food' as Category,
  date: today,
  description: '',
}

export const AddExpenseForm = ({ onAdd }: AddExpenseFormProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [formState, setFormState] = useState(defaultFormState)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {}
    const parsedAmount = parseFloat(formState.amount)
    if (!formState.amount || isNaN(parsedAmount) || parsedAmount < validation.amount.min) {
      newErrors.amount = 'Enter a valid amount.'
    }
    if (!formState.date) newErrors.date = 'Date is required.'
    if (formState.description && formState.description.length > validation.description.maxLength) {
      newErrors.description = `Max ${validation.description.maxLength} characters.`
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return
    onAdd({
      amount: parseFloat(formState.amount),
      category: formState.category,
      date: formState.date,
      description: formState.description || undefined,
    })
    setFormState(defaultFormState)
    setErrors({})
    setIsOpen(false)
  }

  const handleClose = () => {
    setIsOpen(false)
    setFormState(defaultFormState)
    setErrors({})
  }

  const inputClass = "w-full text-sm px-4 py-3 rounded-xl text-white outline-none"
  const inputStyle = {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    fontFamily: "'DM Sans', sans-serif",
  }
  const labelClass = "block text-xs tracking-widest uppercase mb-2"
  const labelStyle = { color: 'rgba(255,255,255,0.4)', fontFamily: "'DM Sans', sans-serif" }
  const errorClass = "text-xs mt-1.5"
  const errorStyle = { color: '#ef4444', fontFamily: "'DM Sans', sans-serif" }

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
            + Add Expense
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
              className="text-lg font-bold mb-6"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              New Expense
            </h2>

            <div className="flex flex-col gap-5">
              {/* Amount + Date */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass} style={labelStyle}>Amount (€)</label>
                  <input
                    autoFocus
                    type="number"
                    min={validation.amount.min}
                    value={formState.amount}
                    onChange={(event) => setFormState({ ...formState, amount: event.target.value })}
                    placeholder="0.00"
                    className={inputClass}
                    style={{ ...inputStyle, borderColor: errors.amount ? '#ef4444' : 'rgba(255,255,255,0.1)' }}
                  />
                  {errors.amount && <p className={errorClass} style={errorStyle}>{errors.amount}</p>}
                </div>
                <div>
                  <label className={labelClass} style={labelStyle}>Date</label>
                  <input
                    type="date"
                    value={formState.date}
                    onChange={(event) => setFormState({ ...formState, date: event.target.value })}
                    className={inputClass}
                    style={{ ...inputStyle, colorScheme: 'dark', borderColor: errors.date ? '#ef4444' : 'rgba(255,255,255,0.1)' }}
                  />
                  {errors.date && <p className={errorClass} style={errorStyle}>{errors.date}</p>}
                </div>
              </div>

              {/* Category */}
              <div>
                <label className={labelClass} style={labelStyle}>Category</label>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(categoryConfig) as Category[]).map((categoryKey) => {
                    const config = categoryConfig[categoryKey]
                    const isSelected = formState.category === categoryKey
                    return (
                      <button
                        key={categoryKey}
                        onClick={() => setFormState({ ...formState, category: categoryKey })}
                        className="py-2.5 rounded-xl text-xs cursor-pointer transition-all"
                        style={{
                          border: isSelected ? `1px solid ${config.color}60` : '1px solid rgba(255,255,255,0.08)',
                          background: isSelected ? `${config.color}18` : 'rgba(255,255,255,0.03)',
                          color: isSelected ? config.color : 'rgba(255,255,255,0.4)',
                          fontFamily: "'DM Sans', sans-serif",
                        }}
                      >
                        <div className="text-base mb-1">{config.emoji}</div>
                        <div>{config.label}</div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className={labelClass} style={labelStyle}>
                  Description <span style={{ color: 'rgba(255,255,255,0.2)' }}>(optional)</span>
                </label>
                <input
                  type="text"
                  value={formState.description}
                  onChange={(event) => setFormState({ ...formState, description: event.target.value })}
                  onKeyDown={(event) => event.key === 'Enter' && handleSubmit()}
                  placeholder="e.g. Grocery shopping"
                  maxLength={validation.description.maxLength}
                  className={inputClass}
                  style={{ ...inputStyle, borderColor: errors.description ? '#ef4444' : 'rgba(255,255,255,0.1)' }}
                />
                {errors.description && <p className={errorClass} style={errorStyle}>{errors.description}</p>}
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSubmit}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold border-none cursor-pointer"
                  style={{ background: '#FB923C', color: '#0F0F0F', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Add Expense
                </button>
                <button
                  onClick={handleClose}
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