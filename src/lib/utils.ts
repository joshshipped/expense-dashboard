import type { Expense, Category } from './types'

// ─── Date helpers ──────────────────────────────────────────────────────────

export const getCurrentMonth = (): string => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

export const getPreviousMonth = (): string => {
  const now = new Date()
  const previous = new Date(now.getFullYear(), now.getMonth() - 1, 1)
  return `${previous.getFullYear()}-${String(previous.getMonth() + 1).padStart(2, '0')}`
}

export const getMonthFromDate = (isoDate: string): string => isoDate.slice(0, 7)

export const formatDate = (isoDate: string): string =>
  new Date(isoDate).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

export const formatMonthLabel = (month: string): string => {
  const [year, monthNumber] = month.split('-')
  return new Date(parseInt(year), parseInt(monthNumber) - 1, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })
}

// ─── Currency ──────────────────────────────────────────────────────────────

export const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)

// ─── Expense calculations ──────────────────────────────────────────────────

export const getExpensesForMonth = (expenses: Expense[], month: string): Expense[] =>
  expenses.filter((expense) => getMonthFromDate(expense.date) === month)

export const getTotalForMonth = (expenses: Expense[], month: string): number =>
  getExpensesForMonth(expenses, month).reduce((total, expense) => total + expense.amount, 0)

export const getTotalByCategory = (
  expenses: Expense[],
  month: string
): Record<Category, number> => {
  const filtered = getExpensesForMonth(expenses, month)
  return filtered.reduce(
    (totals, expense) => ({
      ...totals,
      [expense.category]: (totals[expense.category] || 0) + expense.amount,
    }),
    {} as Record<Category, number>
  )
}

// ─── Budget color ──────────────────────────────────────────────────────────

export const getBudgetColor = (remaining: number, total: number): string => {
  if (total <= 0) return '#22c55e'
  const percentage = (remaining / total) * 100
  if (percentage > 50) return '#22c55e'
  if (percentage > 25) return '#eab308'
  return '#ef4444'
}

// ─── Month comparison ──────────────────────────────────────────────────────

export const getPercentageChange = (current: number, previous: number): number => {
  if (previous === 0) return current > 0 ? 100 : 0
  return ((current - previous) / previous) * 100
}

// ─── Import / Export ───────────────────────────────────────────────────────

export const exportExpensesToJson = (expenses: Expense[]): void => {
  const json = JSON.stringify(expenses, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `expenses-${getCurrentMonth()}.json`
  anchor.click()
  URL.revokeObjectURL(url)
}

export const parseImportedExpenses = (json: string): Expense[] => {
  const parsed = JSON.parse(json)
  if (!Array.isArray(parsed)) throw new Error('Invalid format — expected an array')
  return parsed.filter(
    (item) =>
      typeof item.id === 'string' &&
      typeof item.amount === 'number' &&
      typeof item.category === 'string' &&
      typeof item.date === 'string'
  )
}