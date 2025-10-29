"use client";
import Link from "next/link";
import { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
      <Link href="/" className="flex items-center gap-1 font-bold text-lg">
        <i className="ri-book-3-line"></i> Book List
      </Link>

      <div className="flex gap-4 items-center">
        <Link href="/">Home</Link>
        <Link href="/search">Search</Link>

        {user ? (
          <>
            <Link href="/reading-list">My List</Link>
            <Link href="/profile">Profile</Link>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login">Login</Link>
            <Link
              href="/register"
              className="bg-blue-600 text-white px-3 py-1 rounded"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
