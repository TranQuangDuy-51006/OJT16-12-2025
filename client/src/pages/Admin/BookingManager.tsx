import React, { useState } from "react";
import { Ticket, Plus, Pencil, Trash2, Search } from "lucide-react";

export default function BookingManager() {
  const [bookings, setBookings] = useState([
    { id: 1, user: "Nguyễn A", movie: "Avatar 2", seats: 3, total: 300000, status: "COMPLETED" },
    { id: 2, user: "Trần B", movie: "Mai", seats: 2, total: 180000, status: "PENDING" },
    { id: 3, user: "Phạm C", movie: "Oppenheimer", seats: 4, total: 480000, status: "COMPLETED" },
    { id: 4, user: "Lê D", movie: "Inside Out 2", seats: 1, total: 90000, status: "PENDING" },
    { id: 5, user: "Hoàng E", movie: "Spider-Man", seats: 2, total: 200000, status: "COMPLETED" },
  ]);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const [modalData, setModalData] = useState(null as any);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // SEARCH
  const filtered = bookings.filter(
    (b) =>
      b.user.toLowerCase().includes(search.toLowerCase()) ||
      b.movie.toLowerCase().includes(search.toLowerCase())
  );

  // PAGINATION
  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  // OPEN MODAL (ADD / EDIT)
  const openModal = (item: any = null) => {
    setModalData(
      item || { id: Date.now(), user: "", movie: "", seats: 1, total: 0, status: "PENDING" }
    );
    setIsModalOpen(true);
  };

  // SAVE BOOKING
  const saveBooking = () => {
    if (bookings.some((b) => b.id === modalData.id)) {
      setBookings(bookings.map((b) => (b.id === modalData.id ? modalData : b)));
    } else {
      setBookings([...bookings, modalData]);
    }
    setIsModalOpen(false);
  };

  // DELETE BOOKING
  const deleteBooking = (id: number) => {
    if (confirm("Bạn có chắc muốn xoá đặt vé này?")) {
      setBookings(bookings.filter((b) => b.id !== id));
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Ticket className="w-6 h-6 text-blue-600" />
          Quản lý đặt vé
        </h2>

        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition"
        >
          <Plus className="w-4 h-4" /> Thêm đặt vé
        </button>
      </div>

      {/* SEARCH */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Tìm theo tên người đặt hoặc tên phim..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full table-fixed">
          <thead className="bg-gray-50 text-gray-600 text-sm">
            <tr>
              <th className="px-6 py-3 w-1/6 text-left">Mã</th>
              <th className="px-6 py-3 w-1/6 text-left">Người đặt</th>
              <th className="px-6 py-3 w-1/6 text-left">Phim</th>
              <th className="px-6 py-3 w-1/6 text-left">Số ghế</th>
              <th className="px-6 py-3 w-1/6 text-left">Tổng tiền</th>
              <th className="px-6 py-3 w-1/6 text-center">Thao tác</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {paginated.map((b) => (
              <tr key={b.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium">#{b.id}</td>
                <td className="px-6 py-4">{b.user}</td>
                <td className="px-6 py-4">{b.movie}</td>
                <td className="px-6 py-4">{b.seats}</td>
                <td className="px-6 py-4">{b.total.toLocaleString()}đ</td>

                <td className="px-6 py-4 flex justify-center gap-3">
                  <button
                    onClick={() => openModal(b)}
                    className="p-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-700 rounded-lg"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => deleteBooking(b.id)}
                    className="p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}

            {paginated.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-6 text-gray-500">
                  Không tìm thấy đặt vé nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION REAL */}
      <div className="flex items-center justify-between pt-4">
        <p className="text-sm text-gray-500">
          Hiển thị {paginated.length} / {filtered.length} kết quả
        </p>

        <div className="flex items-center gap-2">
          <button disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50"
          >
            &lt;
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1 border rounded transition ${
                page === i + 1 ? "bg-blue-600 text-white" : "hover:bg-gray-100"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50"
          >
            &gt;
          </button>
        </div>
      </div>

      {/* MODAL ADD/EDIT */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl shadow-lg w-[400px] space-y-4">
            <h3 className="text-lg font-bold">
              {bookings.some((b) => b.id === modalData.id) ? "Sửa đặt vé" : "Thêm đặt vé"}
            </h3>

            <input
              className="w-full border p-2 rounded"
              placeholder="Người đặt"
              value={modalData.user}
              onChange={(e) => setModalData({ ...modalData, user: e.target.value })}
            />

            <input
              className="w-full border p-2 rounded"
              placeholder="Phim"
              value={modalData.movie}
              onChange={(e) => setModalData({ ...modalData, movie: e.target.value })}
            />

            <input
              type="number"
              className="w-full border p-2 rounded"
              placeholder="Số ghế"
              value={modalData.seats}
              onChange={(e) => setModalData({ ...modalData, seats: Number(e.target.value) })}
            />

            <input
              type="number"
              className="w-full border p-2 rounded"
              placeholder="Tổng tiền"
              value={modalData.total}
              onChange={(e) => setModalData({ ...modalData, total: Number(e.target.value) })}
            />

            <select
              className="w-full border p-2 rounded"
              value={modalData.status}
              onChange={(e) => setModalData({ ...modalData, status: e.target.value })}
            >
              <option value="PENDING">PENDING</option>
              <option value="COMPLETED">COMPLETED</option>
            </select>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              >
                Hủy
              </button>

              <button
                onClick={saveBooking}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Lưu
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
