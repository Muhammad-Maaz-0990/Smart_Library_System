const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const booksRouter = require('./routes/books');

dotenv.config();

const app = express();

// a) middleware
// CORS allows the React dev server (different origin) to call this API.
app.use(cors());
// Parse JSON request bodies for POST/DELETE handlers.
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

// b) routes
app.use('/api/books', booksRouter);

// a) server on port 5000
const PORT = 5000;
const MONGODB_URI = process.env.MONGODB_URI;

async function start() {
  if (!MONGODB_URI) {
    // Keep config errors obvious (Atlas connection string must be provided).
    throw new Error('Missing MONGODB_URI. Add it to server/.env');
  }

  // Connect once on startup; Mongoose manages the connection pool.
  await mongoose.connect(MONGODB_URI);

  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
