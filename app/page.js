"use client";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import BookCard from "@/components/BookCard";
import { addToReadingList, toggleFavorite } from "@/lib/api";
import { AuthContext } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function HomePage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const router = useRouter();

  // Fetch books using Axios
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get(
          "https://www.googleapis.com/books/v1/volumes?q=bestsellers&maxResults=12"
        );
        setBooks(res.data.items || []);
      } catch (err) {
        console.error("Error fetching books:", err);
        toast.error("Failed to load books");
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  const handleAddBook = async (book) => {
    if (!user) {
      toast.error("You must login to add books to your reading list");
      router.push("/login");
      return;
    }

    try {
      await addToReadingList({
        googleId: book.id,
        title: book.volumeInfo.title,
        author: book.volumeInfo.authors?.join(", ") || "Unknown",
        coverImage: book.volumeInfo.imageLinks?.thumbnail || "",
      });
      toast.success("Book added to your reading list!");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to add book");
    }
  };

  if (loading) return <p className="text-center">Loading books...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-center">
        Discover Popular Books
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onAdd={() => handleAddBook(book)}
          />
        ))}
      </div>
    </div>
  );
}
