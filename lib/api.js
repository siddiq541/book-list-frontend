import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

// Add token to headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // or from context
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Fetch user's reading list
export const getReadingList = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await api.get("/users/reading-list", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data; // return both readingList and favorites
  } catch (err) {
    console.error("Error fetching reading list:", err);
    throw err;
  }
};

// Add book to reading list
export const addToReadingList = async ({
  googleId,
  title,
  author,
  coverImage,
}) => {
  try {
    const token = localStorage.getItem("token"); // wherever you store it
    const res = await api.post(
      "/users/reading-list",
      { googleId, title, author, coverImage },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return res.data;
  } catch (err) {
    console.error("Error adding to reading list:", err);
    throw err;
  }
};

// Toggle favorite
export const toggleFavorite = async (bookId) => {
  const res = await api.post("/users/favorites", { bookId });
  return res.data;
};

export const removeFromReadingList = async (bookId) => {
  const token = localStorage.getItem("token");
  console.log(bookId);
  const res = await api.delete("/users/reading-list", {
    data: { bookId },
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

export const updateReadingStatus = async (bookId, status) => {
  const res = await api.put("/users/reading-list/status", { bookId, status });
  return res.data;
};

export default api;
