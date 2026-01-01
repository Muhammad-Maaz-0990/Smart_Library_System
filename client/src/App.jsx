import { useEffect, useState } from 'react'
import BookForm from './components/BookForm.jsx'
import BookList from './components/BookList.jsx'
import { createBook, deleteBook, getBooks } from './api.js'

export default function App() {
  const [books, setBooks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDeletingId, setIsDeletingId] = useState('')

  useEffect(() => {
    let isCancelled = false

    async function load() {
      // Fetch existing books once on initial page load.
      setIsLoading(true)
      setError('')
      try {
        const data = await getBooks()
        if (!isCancelled) setBooks(Array.isArray(data) ? data : [])
      } catch (e) {
        // Show a friendly message from the API helper.
        if (!isCancelled) setError(e?.message || 'Failed to load books')
      } finally {
        if (!isCancelled) setIsLoading(false)
      }
    }

    load()
    return () => {
      isCancelled = true
    }
  }, [])

  async function handleAddBook(payload) {
    setIsSubmitting(true)
    setError('')
    try {
      const created = await createBook(payload)
      // Update UI immediately after successful create (no page reload).
      setBooks((prev) => [created, ...prev])
    } catch (e) {
      setError(e?.message || 'Failed to add book')
      throw e
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleDeleteBook(id) {
    setIsDeletingId(id)
    setError('')
    try {
      await deleteBook(id)
      // Remove deleted book from UI.
      setBooks((prev) => prev.filter((b) => b.id !== id))
    } catch (e) {
      setError(e?.message || 'Failed to delete book')
    } finally {
      setIsDeletingId('')
    }
  }

  return (
    <div className="app-shell bg-body-tertiary">
      <header className="border-bottom bg-body">
        <div className="container py-3">
          <h1 className="h4 mb-0">Smart Library</h1>
          <div className="text-body-secondary">
            Manage your books (add, view, delete)
          </div>
        </div>
      </header>

      <main className="container py-4">
        {/* User-friendly errors for failed operations (fetch/add/delete) */}
        {error ? (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        ) : null}

        <div className="row g-4">
          <div className="col-12 col-lg-5">
            <div className="p-3 p-md-4 bg-body rounded border">
              <BookForm onAddBook={handleAddBook} isSubmitting={isSubmitting} />
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <div className="p-3 p-md-4 bg-body rounded border">
              {isLoading ? (
                <div className="text-body-secondary">Loading books…</div>
              ) : (
                <BookList
                  books={books}
                  onDeleteBook={handleDeleteBook}
                  isDeletingId={isDeletingId}
                />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
