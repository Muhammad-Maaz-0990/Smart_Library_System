import { useMemo, useState } from 'react'

const initialForm = {
  title: '',
  author: '',
  isbn: '',
  year: '',
}

export default function BookForm({ onAddBook, isSubmitting }) {
  const [form, setForm] = useState(initialForm)

  const yearNumber = useMemo(() => {
    const n = Number(form.year)
    return Number.isFinite(n) ? n : NaN
  }, [form.year])

  const canSubmit =
    form.title.trim() &&
    form.author.trim() &&
    form.isbn.trim() &&
    Number.isInteger(yearNumber) &&
    !isSubmitting

  function updateField(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!canSubmit) return

    // Delegate the actual creation to the parent (keeps this component reusable).
    await onAddBook({
      title: form.title.trim(),
      author: form.author.trim(),
      isbn: form.isbn.trim(),
      year: yearNumber,
    })

    setForm(initialForm)
  }

  return (
    <div className="card border-0">
      <div className="card-body p-0">
        <h2 className="h5 card-title-tight">Add a book</h2>
        <p className="text-body-secondary mb-3">
          Enter the details below and submit.
        </p>

        <form onSubmit={handleSubmit} className="row g-3">
          <div className="col-12">
            <label className="form-label">Title</label>
            <input
              className="form-control"
              name="title"
              value={form.title}
              onChange={updateField}
              placeholder="e.g. The Pragmatic Programmer"
              autoComplete="off"
              required
            />
          </div>

          <div className="col-12 col-md-6">
            <label className="form-label">Author</label>
            <input
              className="form-control"
              name="author"
              value={form.author}
              onChange={updateField}
              placeholder="e.g. Andrew Hunt"
              autoComplete="off"
              required
            />
          </div>

          <div className="col-12 col-md-6">
            <label className="form-label">ISBN Number</label>
            <input
              className="form-control"
              name="isbn"
              value={form.isbn}
              onChange={updateField}
              placeholder="e.g. 9780135957059"
              autoComplete="off"
              required
            />
          </div>

          <div className="col-12 col-md-6">
            <label className="form-label">Publish Year</label>
            <input
              className="form-control"
              name="year"
              value={form.year}
              onChange={updateField}
              placeholder="e.g. 2019"
              inputMode="numeric"
              required
            />
            <div className="form-text">Must be a whole number.</div>
          </div>

          <div className="col-12 d-grid d-md-block">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!canSubmit}
            >
              {isSubmitting ? 'Adding…' : 'Add Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
