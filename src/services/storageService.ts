/// <reference types="vite/client" />

import { openDB, DBSchema, IDBPDatabase } from 'idb'

interface EnglishAppDB extends DBSchema {
  wordMastery: {
    key: string
    value: { wordId: string; updatedAt: number; [key: string]: unknown }
    indexes: { 'by-word': string }
  }
  readingRecords: {
    key: string
    value: { id: string; date: number; [key: string]: unknown }
    indexes: { 'by-date': number }
  }
  achievements: {
    key: string
    value: { id: string; unlockedAt?: number; [key: string]: unknown }
  }
  userSettings: {
    key: string
    value: { key: string; value: unknown; updatedAt: number }
  }
  speechRecords: {
    key: string
    value: { id: string; date: number; [key: string]: unknown }
    indexes: { 'by-date': number }
  }
}

type StoreName =
  | 'wordMastery'
  | 'readingRecords'
  | 'achievements'
  | 'userSettings'
  | 'speechRecords'

const DB_NAME = 'english-learning-app'
const DB_VERSION = 1

let dbPromise: Promise<IDBPDatabase<EnglishAppDB>> | null = null

function getDB(): Promise<IDBPDatabase<EnglishAppDB>> {
  if (dbPromise) return dbPromise
  dbPromise = openDB<EnglishAppDB>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      const wm = db.createObjectStore('wordMastery', { keyPath: 'wordId' })
      wm.createIndex('by-word', 'wordId', { unique: true })

      const rr = db.createObjectStore('readingRecords', { keyPath: 'id' })
      rr.createIndex('by-date', 'date', { unique: false })

      db.createObjectStore('achievements', { keyPath: 'id' })

      db.createObjectStore('userSettings', { keyPath: 'key' })

      const sr = db.createObjectStore('speechRecords', { keyPath: 'id' })
      sr.createIndex('by-date', 'date', { unique: false })
    }
  }).catch(err => {
    console.warn('[storage] IndexedDB unavailable, falling back to localStorage:', err)
    dbPromise = null
    return null as unknown as IDBPDatabase<EnglishAppDB>
  })
  return dbPromise
}

function fallbackKey(store: string, key: string): string {
  return `${DB_NAME}:${store}:${key}`
}

function fallbackSet<T>(store: string, key: string, value: T): void {
  try {
    localStorage.setItem(fallbackKey(store, key), JSON.stringify(value))
  } catch (e) {
    console.warn('[storage] localStorage set failed:', e)
  }
}

function fallbackGet<T>(store: string, key: string): T | undefined {
  try {
    const raw = localStorage.getItem(fallbackKey(store, key))
    return raw ? (JSON.parse(raw) as T) : undefined
  } catch (e) {
    console.warn('[storage] localStorage get failed:', e)
    return undefined
  }
}

function fallbackDelete(store: string, key: string): void {
  try {
    localStorage.removeItem(fallbackKey(store, key))
  } catch (e) {
    console.warn('[storage] localStorage delete failed:', e)
  }
}

function fallbackList<T>(store: string): T[] {
  const prefix = `${DB_NAME}:${store}:`
  const out: T[] = []
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (k && k.startsWith(prefix)) {
        const raw = localStorage.getItem(k)
        if (raw) out.push(JSON.parse(raw) as T)
      }
    }
  } catch (e) {
    console.warn('[storage] localStorage list failed:', e)
  }
  return out
}

export async function setItem<T>(store: StoreName, key: string, value: T): Promise<void> {
  const db = await getDB()
  if (db) {
    await db.put(store as never, value as never)
  } else {
    fallbackSet(store, key, value)
  }
}

export async function getItem<T>(store: StoreName, key: string): Promise<T | undefined> {
  const db = await getDB()
  if (db) {
    const v = await db.get(store as never, key as never)
    return v as T | undefined
  }
  return fallbackGet<T>(store, key)
}

export async function updateItem<T extends Record<string, unknown>>(
  store: StoreName,
  key: string,
  patch: Partial<T>
): Promise<T | undefined> {
  const existing = (await getItem<T>(store, key)) ?? ({} as T)
  const merged = { ...existing, ...patch }
  await setItem(store, key, merged)
  return merged
}

export async function deleteItem(store: StoreName, key: string): Promise<void> {
  const db = await getDB()
  if (db) {
    await db.delete(store as never, key as never)
  } else {
    fallbackDelete(store, key)
  }
}

export async function listItems<T>(store: StoreName): Promise<T[]> {
  const db = await getDB()
  if (db) {
    return (await db.getAll(store as never)) as T[]
  }
  return fallbackList<T>(store)
}

export async function clearStore(store: StoreName): Promise<void> {
  const db = await getDB()
  if (db) {
    await db.clear(store as never)
    return
  }
  const prefix = `${DB_NAME}:${store}:`
  const keys: string[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k && k.startsWith(prefix)) keys.push(k)
  }
  keys.forEach(k => localStorage.removeItem(k))
}

// ---------- Vocabulary helpers ----------
import type { WordEntry, WordMastery } from '@/types'

export async function saveCachedWordList(list: WordEntry[]): Promise<void> {
  try {
    localStorage.setItem(`${DB_NAME}:wordList`, JSON.stringify(list))
  } catch {
    /* noop */
  }
}

export async function getCachedWordList(): Promise<WordEntry[]> {
  try {
    const raw = localStorage.getItem(`${DB_NAME}:wordList`)
    return raw ? (JSON.parse(raw) as WordEntry[]) : []
  } catch {
    return []
  }
}

export async function saveMastery(m: WordMastery): Promise<void> {
  await setItem('wordMastery', m.wordId, m)
}

export async function getAllMasteries(): Promise<WordMastery[]> {
  return listItems<WordMastery>('wordMastery')
}
