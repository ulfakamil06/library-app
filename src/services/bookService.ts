import type { Book } from '../types/Book'

export async function getBooks(): Promise<Book[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/books.json`)
  if (!response.ok) {
    throw new Error('Failed to load books')
  }
  return response.json()
}

export async function getBookById(id: number): Promise<Book | undefined> {
  const books = await getBooks()
  return books.find((book) => book.id === id)
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function createBook(book: Omit<Book, 'id'>): Promise<Book> {
  await delay(300)
  return { ...book, id: Date.now() }
}

export async function updateBook(book: Book): Promise<Book> {
  await delay(300)
  return book
}

export async function deleteBook(id: number): Promise<number> {
  await delay(300)
  return id
}