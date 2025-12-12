import React, { useState } from "react";
import { Plus, Search, Edit, Trash2, Film } from "lucide-react";

interface Movie {
  id: number;
  title: string;
  author: string;
  type: string;
  duration: number;
  release_date: string;
}

const MovieManager: React.FC = () => {
  const [search, setSearch] = useState("");

  const [movies, setMovies] = useState<Movie[]>([
    {
      id: 1,
      title: "Avatar: The Way of Water",
      author: "James Cameron",
      type: "3D",
      duration: 192,
      release_date: "2024-12-16",
    },
    {
      id: 2,
      title: "Oppenheimer",
      author: "Christopher Nolan",
      type: "2D",
      duration: 180,
      release_date: "2024-07-21",
    },
    {
      id: 3,
      title: "Mai",
      author: "Trấn Thành",
      type: "2D",
      duration: 131,
      release_date: "2024-02-10",
    },
    {
      id: 2,
      title: "Oppenheimer",
      author: "Christopher Nolan",
      type: "2D",
      duration: 180,
      release_date: "2024-07-21",
    },
    {
      id: 3,
      title: "Mai",
      author: "Trấn Thành",
      type: "2D",
      duration: 131,
      release_date: "2024-02-10",
    },
  ]);

  const filtered = movies.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Film className="w-6 h-6 text-blue-600" />
          Quản lý phim
        </h2>

        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition">
          <Plus className="w-4 h-4" />
          Thêm phim
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Tìm theo tên phim..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full">
          <thead className="bg-gray-50 text-gray-600 text-sm">
            <tr>
              <th className="px-6 py-3 text-left">ID</th>
              <th className="px-6 py-3 text-left">Tên phim</th>
              <th className="px-6 py-3 text-left">Đạo diễn</th>
              <th className="px-6 py-3 text-left">Loại</th>
              <th className="px-6 py-3 text-left">Thời lượng</th>
              <th className="px-6 py-3 text-left">Ngày phát hành</th>
              <th className="px-6 py-3 text-center">Thao tác</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {filtered.map((movie) => (
              <tr key={movie.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4">{movie.id}</td>

                <td className="px-6 py-4 font-medium">{movie.title}</td>

                <td className="px-6 py-4 text-gray-600">{movie.author}</td>

                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      movie.type === "3D"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {movie.type}
                  </span>
                </td>

                <td className="px-6 py-4 text-gray-600">
                  {movie.duration} phút
                </td>

                <td className="px-6 py-4 text-gray-600">
                  {new Date(movie.release_date).toLocaleDateString("vi-VN")}
                </td>

                <td className="px-6 py-4 flex items-center justify-center gap-3">
                  <button className="p-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-700 rounded-lg transition">
                    <Edit className="w-4 h-4" />
                  </button>

                  <button className="p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-6 text-gray-500">
                  Không tìm thấy phim nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between pt-4">
        <p className="text-sm text-gray-500">
          Hiển thị {filtered.length} / {movies.length} phim
        </p>

        <div className="flex items-center gap-2">
          <button className="px-3 py-1 border rounded hover:bg-gray-100">
            &lt;
          </button>
          <button className="px-3 py-1 border rounded bg-blue-600 text-white">
            1
          </button>
          <button className="px-3 py-1 border rounded hover:bg-gray-100">
            2
          </button>
          <button className="px-3 py-1 border rounded hover:bg-gray-100">
            &gt;
          </button>
        </div>
      </div>

    </div>
  );
};

export default MovieManager;
