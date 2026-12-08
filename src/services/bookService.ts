import type { Book } from '../types/Book'

export async function getBooks(): Promise<Book[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/books.json`)
  if (!response.ok) {
    throw new Error('Failed to load books')
  }
  return response.json()
}