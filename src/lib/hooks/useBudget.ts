import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEYS } from '@/lib/constants'
import { getCurrentMonth } from '@/lib/utils'
import type { MonthlyBudget, CategoryBudget, Category } from '@/lib/types'

export const useBudget = () => {
  const [budgets, setBudgets] = useLocalStorage<MonthlyBudget[]>(STORAGE_KEYS.budgets, [])

  const getBudgetForMonth = (month: string): MonthlyBudget | undefined =>
    budgets.find((budget) => budget.month === month)

  const setMonthlyBudget = (totalLimit: number, categoryBudgets: CategoryBudget[]) => {
    const month = getCurrentMonth()
    setBudgets((previousBudgets) => {
      const filtered = previousBudgets.filter((budget) => budget.month !== month)
      return [...filtered, { month, totalLimit, categoryBudgets }]
    })
  }

  const getCategoryBudget = (category: Category, month: string): number | undefined =>
    getBudgetForMonth(month)?.categoryBudgets.find(
      (categoryBudget) => categoryBudget.category === category
    )?.limit

  return {
    budgets,
    getBudgetForMonth,
    setMonthlyBudget,
    getCategoryBudget,
  }
}