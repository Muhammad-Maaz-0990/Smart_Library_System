# Smart Library System

A simple full-stack Book Management app.

- **Frontend:** React (Vite) + Bootstrap (responsive UI)
- **Backend:** Node.js + Express REST API
- **Database:** MongoDB Atlas via Mongoose

## Features

- Add a book (title, author, isbn, year)
- View all books
- Delete a book
- User-friendly error messages on failed operations

## Folder Structure

- `client/` — React single-page app
- `server/` — Express REST API + Mongoose

## Prerequisites

- Node.js (LTS recommended)
- MongoDB Atlas connection string

## Setup

### 1) Install dependencies

From the project root:

```bash
npm install
```

Then install server and client dependencies:

```bash
cd server
npm install
cd ..
cd client
npm install
```

### 2) Configure MongoDB Atlas

Create a `server/.env` file (copy from `server/.env.example`) and set:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<dbName>?retryWrites=true&w=majority
```

## Run the app

### Development (single command)

From the project root:

```bash
npm run dev
```

- React dev server runs on Vite’s default port (shown in terminal)
- API runs on `http://localhost:5000`
- The client proxies `/api/*` requests to the backend via `client/vite.config.js`

### Production-like start

From the project root:

```bash
npm start
```

This runs the backend with `node` and the frontend using Vite preview.

## API Endpoints

- `GET /api/books` — list books
- `POST /api/books` — create a book
- `DELETE /api/books/:id` — delete a book

**Book payload** (POST):

```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "isbn": "9780132350884",
  "year": 2008
}
```

## Notes

- Make sure your MongoDB Atlas network settings allow connections from your IP.
- If `bootstrap/dist/css/bootstrap.min.css` cannot be resolved, run `npm install` inside `client/`.