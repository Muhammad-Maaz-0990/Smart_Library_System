export default function BookList({ books, onDeleteBook, isDeletingId }) {
  // Pure display component: renders provided books and calls back on delete.
  return (
    <div className="card border-0">
      <div className="card-body p-0">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div>
            <h2 className="h5 card-title-tight">Books</h2>
            <div className="text-body-secondary">{books.length} total</div>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-striped align-middle mb-0">
            <thead>
              <tr>
                <th scope="col">Title</th>
                <th scope="col">Author</th>
                <th scope="col">ISBN</th>
                <th scope="col">Year</th>
                <th scope="col" className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {books.map((b) => (
                <tr key={b.id}>
                  <td className="fw-semibold">{b.title}</td>
                  <td>{b.author}</td>
                  <td className="text-body-secondary">{b.isbn}</td>
                  <td>{b.year}</td>
                  <td className="text-end">
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm btn-delete"
                      onClick={() => onDeleteBook(b.id)}
                      disabled={isDeletingId === b.id}
                      aria-label={`Delete ${b.title}`}
                    >
                      {isDeletingId === b.id ? 'Deleting…' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
