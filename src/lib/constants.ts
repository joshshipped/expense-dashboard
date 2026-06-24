import type { Category } from './types'

export const STORAGE_KEYS = {
  expenses: 'expense-dashboard:expenses',
  budgets: 'expense-dashboard:budgets',
} as const

export const categoryConfig: Record<
  Category,
  { label: string; emoji: string; color: string }
> = {
  food:          { label: 'Food',          emoji: '🍔', color: '#f97316' },
  transport:     { label: 'Transport',     emoji: '🚗', color: '#3b82f6' },
  shopping:      { label: 'Shopping',      emoji: '🛍️', color: '#a855f7' },
  entertainment: { label: 'Entertainment', emoji: '🎬', color: '#ec4899' },
  health:        { label: 'Health',        emoji: '💊', color: '#22c55e' },
  other:         { label: 'Other',         emoji: '🎯', color: '#94a3b8' },
}

export const validation = {
  amount: { min: 0.01 },
  description: { maxLength: 60 },
  totalBudget: { min: 1 },
  categoryBudget: { min: 1 },
} as const