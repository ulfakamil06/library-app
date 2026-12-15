import { create } from 'zustand'
import type { Book } from '../types/Book'
import * as bookService from '../services/bookService'

interface BookState {
  books: Book[]
  loading: boolean
  error: string
  loaded: boolean
  fetchBooks: () => Promise<void>
  addBook: (book: Omit<Book, 'id'>) => Promise<void>
  editBook: (book: Book) => Promise<void>
  removeBook: (id: number) => Promise<void>
}

export const useBookStore = create<BookState>((set, get) => ({
  books: [],
  loading: true,
  error: '',
  loaded: false,

  fetchBooks: async () => {
    if (get().loaded) return
    set({ loading: true, error: '' })
    try {
      const books = await bookService.getBooks()
      set({ books, loaded: true })
    } catch {
      set({ error: 'Could not load books. Please try again.' })
    } finally {
      set({ loading: false })
    }
  },

  addBook: async (book) => {
    const newBook = await bookService.createBook(book)
    set((state) => ({ books: [...state.books, newBook] }))
  },

  editBook: async (book) => {
    const updated = await bookService.updateBook(book)
    set((state) => ({
      books: state.books.map((b) => (b.id === updated.id ? updated : b)),
    }))
  },

  removeBook: async (id) => {
    await bookService.deleteBook(id)
    set((state) => ({ books: state.books.filter((b) => b.id !== id) }))
  },
}))