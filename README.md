# 📚 Book List Frontend

A modern **Book List frontend** for managing your book collection.  
Connects to a backend API to **add, edit, delete, and view books** with a clean and responsive UI.

---

## 🔗 Features

The frontend interacts with the **Book List API**, which supports the following:

- 🆕 **Add Books** – Add new books with title, author, and read status.
- 📖 **View Books** – Display all books in a table with their details.
- ✏️ **Edit Books** – Update book information.
- 🗑️ **Delete Books** – Remove books from the list.
- 🔍 **View by ID** – Fetch and display a specific book by its ID.

Each book contains:

- 🏷️ **Title**
- 🖼️**Cover Image**
- ✍️ **Author**
- ✅ **Read / Not Read Status**
- 🆔 **Unique ID**

---

## 🚀 Technologies Used

- **Next.js 16** – Modern React framework with App Router
- **Tailwind CSS v4** – For responsive, utility-first styling
- **PostCSS** – To compile Tailwind
- **Axios** – For connecting to the backend API

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/siddiq541/booklist-frontend.git
cd booklist-frontend
```

### 2. Install dependencies

```bash
   npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root:

NEXT_PUBLIC_API_URL=https://your-backend-render-url.onrender.com

Replace with your deployed backend URL.

### 4. Run the development server

```bash
npm run dev
```

Open http://localhost:3000
to view your app.

## 📌 Usage

- **Add a Book:** Go to the "Add Book" page, fill in the form, and submit.

- **Edit a Book:** Click the edit icon next to a book, update the details, and save.

- **Delete a Book:** Click the delete icon to remove the book.

- **View Books:** The homepage lists all books in a table format.

- **Fetch by ID:** Navigate to `/books/[id]` to view a single book (optional feature).

## 🎨 Styling

- Fully responsive design with `Tailwind CSS v4`

- Utility classes used for layout, colors, typography, and spacing

- Easy to extend with custom components or themes

## ⚡ Future Enhancements

User authentication for private book lists

Search and filter by title, author, or read status

Sort books by title or read status

Dark mode support

## 📄 License

MIT License © 2025 – M.Siddiq
