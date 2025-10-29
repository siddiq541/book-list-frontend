"use client";
import { useEffect, useState, useContext } from "react";
import { AuthContext } from "@/context/AuthContext";
import toast from "react-hot-toast";
import api from "@/lib/api";
import { useRouter } from "next/navigation";

export default function ReadingListPage() {
  const { user, loading } = useContext(AuthContext);
  const router = useRouter();

  const [readingList, setReadingList] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loadingList, setLoadingList] = useState(true);

  // Redirect if not logged in
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  // Fetch reading list
  const fetchReadingList = async () => {
    if (!user) return;
    try {
      const res = await api.get("/users/reading-list");
      setReadingList(res.data.readingList || []);
      setFavorites(res.data.favorites || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load reading list");
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    if (user) fetchReadingList();
  }, [user]);

  const handleToggleFavorite = async (bookId) => {
    try {
      await api.put(`/users/favorite/${bookId}`);
      toast.success("Favorite updated!");
      fetchReadingList();
    } catch (err) {
      toast.error("Failed to update favorite");
    }
  };

  const handleRemoveBook = async (bookId) => {
    try {
      await api.delete(`/users/reading-list/${bookId}`);
      toast.success("Book removed from reading list");
      fetchReadingList();
    } catch (err) {
      toast.error("Failed to remove book");
    }
  };

  const handleStatusChange = async (bookId, newStatus) => {
    try {
      await api.put(`/users/reading-list/status`, {
        bookId,
        status: newStatus,
      });
      toast.success("Book status updated");
      fetchReadingList();
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  if (loading || loadingList) return <p className="text-center">Loading...</p>;
  if (!readingList.length)
    return <p className="text-center">Your reading list is empty.</p>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
      {readingList.map((item) => {
        const book = item.book || {};
        const isFavorite = favorites.includes(book._id);

        return (
          <div
            key={book._id}
            className="p-2 bg-white shadow rounded flex flex-col items-center"
          >
            <img
              src={book.coverImage}
              alt={book.title}
              className="mb-2 w-24 h-36 object-cover"
            />
            <h3 className="font-semibold">{book.title}</h3>
            <p>Author: {book.author}</p>
            <p>Status: {item.status}</p>

            <select
              value={item.status}
              onChange={(e) => handleStatusChange(book._id, e.target.value)}
              className="mt-2 p-1 border rounded"
            >
              <option value="want-to-read">Want to Read</option>
              <option value="reading">Reading</option>
              <option value="read">Read</option>
            </select>

            <div className="mt-2 flex gap-2">
              <button
                onClick={() => handleToggleFavorite(book._id)}
                className="px-2 py-1 rounded"
              >
                {isFavorite ? "❤️" : "🤍"}
              </button>
              <button
                onClick={() => handleRemoveBook(book._id)}
                className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
