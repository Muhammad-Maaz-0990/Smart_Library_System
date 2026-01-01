const express = require('express');
const mongoose = require('mongoose');
const Book = require('../models/Book');

const router = express.Router();

// Small helpers to keep validation readable.
function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function parseYear(value) {
  if (typeof value === 'number') return value;
  if (typeof value === 'string' && value.trim() !== '') return Number(value);
  return NaN;
}

// GET /api/books - retrieve all books
router.get('/', async (req, res) => {
  try {
    // Sort newest first so newly added books appear at the top.
    const books = await Book.find().sort({ createdAt: -1 }).lean();
    res.json(
      books.map((b) => ({
        id: String(b._id),
        title: b.title,
        author: b.author,
        isbn: b.isbn,
        year: b.year,
        createdAt: b.createdAt,
        updatedAt: b.updatedAt,
      }))
    );
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch books.' });
  }
});

// POST /api/books - add a new book
router.post('/', async (req, res) => {
  try {
    const { title, author, isbn, year } = req.body ?? {};
    const parsedYear = parseYear(year);

    // Basic input validation (keeps DB clean and error messages consistent).
    if (
      !isNonEmptyString(title) ||
      !isNonEmptyString(author) ||
      !isNonEmptyString(isbn) ||
      !Number.isInteger(parsedYear)
    ) {
      return res.status(400).json({
        message: 'Invalid payload. Required: title, author, isbn, year (integer).',
      });
    }

    const created = await Book.create({
      title: title.trim(),
      author: author.trim(),
      isbn: isbn.trim(),
      year: parsedYear,
    });

    res.status(201).json({
      id: String(created._id),
      title: created.title,
      author: created.author,
      isbn: created.isbn,
      year: created.year,
      createdAt: created.createdAt,
      updatedAt: created.updatedAt,
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to add book.' });
  }
});

// DELETE /api/books/:id - delete a book by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Avoid casting errors when the id isn't a valid MongoDB ObjectId.
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid book id.' });
    }

    const deleted = await Book.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Book not found.' });
    }

    res.status(204).send();
  } catch (err) {
    return res.status(500).json({ message: 'Failed to delete book.' });
  }
});

module.exports = router;
