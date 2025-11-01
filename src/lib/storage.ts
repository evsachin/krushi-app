export type Client = {
  id: string
  name: string
  city: string
  info: string
  contact: string
}

export type Employee = {
  id: string
  name: string
  city: string
  info: string
  contact: string
}

export type Award = {
  id: string
  title: string
  year: string
  description: string
  photoUrl?: string
  videoUrl?: string
  products?: string
  prizes?: string
}

type StorageKey = 'clients' | 'employees' | 'awards'

export function readList<T>(key: StorageKey): T[] {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return []
    return JSON.parse(raw) as T[]
  } catch {
    return []
  }
}

export function writeList<T>(key: StorageKey, list: T[]) {
  localStorage.setItem(key, JSON.stringify(list))
}

export function addItem<T extends { id: string }>(key: StorageKey, item: T) {
  const list = readList<T>(key)
  list.unshift(item)
  writeList<T>(key, list)
}

export function removeItem(key: StorageKey, id: string) {
  const list = readList<any>(key)
  const next = list.filter((x: any) => x.id !== id)
  writeList(key, next)
}

export function uid(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}


