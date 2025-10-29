"use client";
import toast from "react-hot-toast";
import { addToReadingList } from "@/lib/api";
import { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function BookCard({ book }) {
  const { user } = useContext(AuthContext);
  const router = useRouter();

  if (!book || !book.volumeInfo) return null;

  const { id, volumeInfo } = book;
  const title = volumeInfo.title || "No title";
  const authors = volumeInfo.authors?.join(", ") || "Unknown author";
  const thumbnail = volumeInfo.imageLinks?.thumbnail;

  const handleAddToReadingList = async () => {
    if (!user) {
      toast.error("You must login to add books");
      router.push("/login");
      return;
    }

    try {
      await addToReadingList({
        googleId: id,
        title,
        author: authors,
        coverImage: thumbnail,
      });
      toast.success("Book added!");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to add book");
    }
  };

  return (
    <div className="bg-white shadow rounded p-3 flex flex-col items-center">
      {thumbnail && (
        <img
          src={thumbnail}
          alt={title}
          className="mb-2 w-24 h-36 object-cover"
        />
      )}
      <h3 className="font-semibold text-center">{title}</h3>
      <p className="text-sm text-gray-500">{authors}</p>
      <div className="mt-2 flex gap-2">
        <button
          onClick={handleAddToReadingList}
          className="px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Add to Reading List
        </button>
      </div>
    </div>
  );
}
