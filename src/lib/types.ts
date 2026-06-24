export type Category = 'food' | 'transport' | 'shopping' | 'entertainment' | 'health' | 'other'

export type View = 'overview' | 'expenses' | 'budget'

export interface Expense {
  id: string
  amount: number
  category: Category
  date: string        // ISO date string "2025-04-15"
  description?: string
}

export interface CategoryBudget {
  category: Category
  limit: number
}

export interface MonthlyBudget {
  month: string           // "2025-04"
  totalLimit: number
  categoryBudgets: CategoryBudget[]
}