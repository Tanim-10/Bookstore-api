# 📚 Bookstore REST API

A clean and modular RESTful API built with **Node.js**, **Express**, and **MongoDB (Mongoose)** for managing a bookstore's inventory.

---

## 🚀 Features

- 📖 **Fetch All Books**: Retrieve a complete list of books stored in the database.
- 🔍 **Fetch Single Book**: Get detailed information about a specific book by its ID.
- ➕ **Add New Book**: Insert new books into the database with built-in schema validation.
- ✏️ **Update Book Details**: Modify existing book attributes (title, author, publication year).
- 🗑️ **Delete Book**: Remove a book from the catalog by its ID.
- 🛡️ **Schema Validation**: Built-in rules for titles, author names, and valid publication years.

---

## 🛠️ Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js (v5)](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/)
- **ODM**: [Mongoose (v9)](https://mongoosejs.com/)
- **Dev Tooling**: [Nodemon](https://nodemon.io/) & [dotenv](https://github.com/motdotla/dotenv)

---

## 📁 Project Structure

```text
15.Bookstore-project/
├── controllers/
│   └── book-controller.js  # Business logic & CRUD handlers
├── database/
│   └── db.js               # MongoDB connection setup
├── models/
│   └── book.js             # Mongoose schema definition for Book
├── routes/
│   └── book-routes.js      # Express router endpoints
├── .env                    # Environment variables configuration
├── package.json            # Project metadata and dependencies
└── server.js               # Application entry point
```

---

## ⚙️ Data Model (Book Schema)

| Field | Type | Required | Validation Rules |
| :--- | :--- | :--- | :--- |
| `title` | `String` | Yes | Max 100 characters, trimmed |
| `author` | `String` | Yes | Max 50 characters, trimmed |
| `year` | `Number` | Yes | Min: `1450`, Max: Current Year |
| `createdAt` | `Date` | No | Auto-generated timestamp (`Date.now`) |

---

## 🔌 API Endpoints

Base URL: `http://localhost:3000/api/books`

| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| **GET** | `/get` | Fetch all books | None |
| **GET** | `/get/:id` | Fetch a specific book by ID | None |
| **POST** | `/create` | Add a new book | JSON object with `title`, `author`, `year` |
| **PUT** | `/update/:id` | Update an existing book | JSON object with updated fields |
| **DELETE** | `/delete/:id` | Delete a book by ID | None |

---

## 📝 Example Request & Response Payloads

### 1. Create a Book (`POST /api/books/create`)

**Request Body:**
```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "year": 1925
}
```

**Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Book added",
  "data": {
    "_id": "64f8a12bc9e1a23456789abc",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "year": 1925,
    "createdAt": "2026-08-06T00:00:00.000Z",
    "__v": 0
  }
}
```

---

### 2. Fetch All Books (`GET /api/books/get`)

**Response (`200 OK`):**
```json
{
  "success": true,
  "message": "List of books fetched successfully",
  "data": [
    {
      "_id": "64f8a12bc9e1a23456789abc",
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "year": 1925,
      "createdAt": "2026-08-06T00:00:00.000Z"
    }
  ]
}
```

---

## 🚦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [MongoDB](https://www.mongodb.com/) instance (Local or MongoDB Atlas cluster)

### Installation & Setup

1. **Clone the repository / navigate to project directory**:
   ```bash
   cd 15.Bookstore-project
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory (or update the existing one):
   ```env
   PORT=3000
   ```

4. **Run the Application**:

   - **Development Mode** (with hot-reloading via Nodemon):
     ```bash
     npm run dev
     ```

   - **Production Mode**:
     ```bash
     npm start
     ```

The server will start running at `http://localhost:3000`.

---

## 📄 License

This project is licensed under the ISC License.
