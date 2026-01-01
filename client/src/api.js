// Centralized API helpers so components stay focused on UI/state.
// The backend returns JSON with { message } on errors.

async function readErrorMessage(res, fallbackMessage) {
  try {
    const data = await res.json()
    if (data && typeof data.message === 'string' && data.message.trim()) {
      return data.message
    }
  } catch {
    // Ignore JSON parse errors and fall back to a generic message.
  }
  return fallbackMessage
}

export async function getBooks() {
  const res = await fetch('/api/books');
  if (!res.ok) {
    throw new Error(await readErrorMessage(res, 'Failed to fetch books'))
  }
  return res.json();
}

export async function createBook(payload) {
  const res = await fetch('/api/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await readErrorMessage(res, 'Failed to add book'))
  }
  return res.json();
}

export async function deleteBook(id) {
  const res = await fetch(`/api/books/${id}`, { method: 'DELETE' });
  if (!res.ok && res.status !== 204) {
    throw new Error(await readErrorMessage(res, 'Failed to delete book'))
  }
}
