import { useState } from 'react'

export const useLocalStorage = <StoredValue>(
  key: string,
  initialValue: StoredValue
): [StoredValue, (value: StoredValue | ((previous: StoredValue) => StoredValue)) => void] => {
  const [storedValue, setStoredValue] = useState<StoredValue>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? (JSON.parse(item) as StoredValue) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = (value: StoredValue | ((previous: StoredValue) => StoredValue)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch {
      console.error(`Failed to save to localStorage key "${key}"`)
    }
  }

  return [storedValue, setValue]
}