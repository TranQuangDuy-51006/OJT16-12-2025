import React, { useState } from "react";
import { CalendarPlus, Pencil, Trash2, Calendar } from "lucide-react";

export default function ShowtimeManager() {
  const [selectedDate, setSelectedDate] = useState("");

  const showtimes = [
    { id: 1, movie: "Avatar 2", room: "Phòng 1", time: "14:00", date: "2024-05-20" },
    { id: 2, movie: "Mai", room: "Phòng 2", time: "18:00", date: "2024-05-20" },
  ];

  const filtered = showtimes.filter(
    (s) => !selectedDate || s.date === selectedDate
  );

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Calendar className="w-6 h-6 text-blue-600" />
          Quản lý lịch chiếu
        </h2>

        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition">
          <CalendarPlus className="w-4 h-4" />
          Tạo lịch chiếu
        </button>
      </div>

      {/* Date Filter */}
      <div className="flex gap-3">
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full">
          <thead className="bg-gray-50 text-gray-600 text-sm">
            <tr>
              <th className="px-6 py-3 text-left">Phim</th>
              <th className="px-6 py-3 text-left">Phòng chiếu</th>
              <th className="px-6 py-3 text-left">Giờ chiếu</th>
              <th className="px-6 py-3 text-left">Ngày</th>
              <th className="px-6 py-3 text-center">Thao tác</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {filtered.map((st) => (
              <tr key={st.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium">{st.movie}</td>
                <td className="px-6 py-4">{st.room}</td>
                <td className="px-6 py-4 text-gray-700">{st.time}</td>
                <td className="px-6 py-4 text-gray-700">
                  {new Date(st.date).toLocaleDateString("vi-VN")}
                </td>

                <td className="px-6 py-4 flex items-center justify-center gap-3">
                  <button className="p-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-700 rounded-lg transition">
                    <Pencil className="w-4 h-4" />
                  </button>

                  <button className="p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-6 text-gray-500">
                  Không có lịch chiếu nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination (giả lập giống MovieManager) */}
      <div className="flex items-center justify-between pt-4">
        <p className="text-sm text-gray-500">
          Hiển thị {filtered.length} / {showtimes.length} lịch chiếu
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
}
