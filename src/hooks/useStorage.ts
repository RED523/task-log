import { useCallback } from 'react'
import type { Demand } from '../types'

const STORAGE_KEY = 'task-log-demands'

export function useStorage() {
  const getDemands = useCallback(async (): Promise<Demand[]> => {
    return new Promise((resolve) => {
      if (typeof chrome !== 'undefined' && chrome.storage) {
        chrome.storage.local.get([STORAGE_KEY], (result) => {
          const data = result[STORAGE_KEY]
          resolve(Array.isArray(data) ? data : [])
        })
      } else {
        const data = localStorage.getItem(STORAGE_KEY)
        resolve(data ? JSON.parse(data) : [])
      }
    })
  }, [])

  const saveDemands = useCallback(async (demands: Demand[]) => {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.local.set({ [STORAGE_KEY]: demands })
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(demands))
    }
  }, [])

  return { getDemands, saveDemands }
}
