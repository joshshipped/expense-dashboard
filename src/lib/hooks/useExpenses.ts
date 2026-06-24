import { useLocalStorage } from './useLocalStorage'
import { exportExpensesToJson, parseImportedExpenses } from '@/lib/utils'
import { STORAGE_KEYS } from '@/lib/constants'
import type { Expense } from '@/lib/types'

export const useExpenses = () => {
  const [expenses, setExpenses] = useLocalStorage<Expense[]>(STORAGE_KEYS.expenses, [])

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...expense,
      id: crypto.randomUUID(),
    }
    setExpenses((previousExpenses) => [newExpense, ...previousExpenses])
  }

  const deleteExpense = (id: string) => {
    setExpenses((previousExpenses) =>
      previousExpenses.filter((expense) => expense.id !== id)
    )
  }

  const exportExpenses = () => {
    exportExpensesToJson(expenses)
  }

  const importExpenses = (file: File) => {
    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const importedExpenses = parseImportedExpenses(event.target?.result as string)
        setExpenses((previousExpenses) => {
          const existingIds = new Set(previousExpenses.map((expense) => expense.id))
          const newExpenses = importedExpenses.filter(
            (expense) => !existingIds.has(expense.id)
          )
          return [...newExpenses, ...previousExpenses]
        })
      } catch {
        console.error('Failed to import expenses')
      }
    }
    reader.readAsText(file)
  }

  return {
    expenses,
    addExpense,
    deleteExpense,
    exportExpenses,
    importExpenses,
  }
}