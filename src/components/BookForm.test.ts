import { describe, expect, it } from 'vitest'
import { validateBook } from './BookForm'

const validBook = {
  title: 'Dune',
  author: 'Frank Herbert',
  genre: 'Science Fiction',
  year: 1965,
  available: true,
}

describe('validateBook', () => {
  it('returns no errors for a valid book', () => {
    expect(validateBook(validBook)).toEqual({})
  })

  it('requires a title', () => {
    const errors = validateBook({ ...validBook, title: '' })
    expect(errors.title).toBe('Title is required.')
  })

  it('rejects a year in the future', () => {
    const errors = validateBook({ ...validBook, year: 3000 })
    expect(errors.year).toBeDefined()
  })
})