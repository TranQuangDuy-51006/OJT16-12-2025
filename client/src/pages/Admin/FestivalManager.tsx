import React, { useState } from "react";
import { Gift, Plus, Search, Pencil, Trash2 } from "lucide-react";

export default function FestivalManager() {
  const [events, setEvents] = useState([
    { id: 1, name: "Movie Marathon 2024", date: "2024-06-01" },
    { id: 2, name: "Cinema Day 2024", date: "2024-07-15" },
    { id: 3, name: "Summer Film Week", date: "2024-08-10" },
    { id: 4, name: "Halloween Horror Night", date: "2024-10-31" },
    { id: 5, name: "New Year Movie Gala", date: "2025-01-01" },
  ]);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const [modalData, setModalData] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // SEARCH
  const filtered = events.filter((ev) =>
    ev.name.toLowerCase().includes(search.toLowerCase())
  );

  // PAGINATION
  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  // OPEN MODAL (ADD / EDIT)
  const openModal = (item: any = null) => {
    setModalData(
      item || {
        id: Date.now(),
        name: "",
        date: "",
      }
    );
    setIsModalOpen(true);
  };

  // SAVE EVENT
  const saveEvent = () => {
    if (!modalData) return;

    const exists = events.some((ev) => ev.id === modalData.id);
    if (exists) {
      setEvents(events.map((ev) => (ev.id === modalData.id ? modalData : ev)));
    } else {
      setEvents([...events, modalData]);
    }
    setIsModalOpen(false);
  };

  // DELETE EVENT
  const deleteEvent = (id: number) => {
    if (confirm("Bạn có chắc muốn xoá sự kiện này?")) {
      setEvents(events.filter((ev) => ev.id !== id));
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Gift className="w-6 h-6 text-blue-600" />
          Quản lý sự kiện
        </h2>

        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition"
        >
          <Plus className="w-4 h-4" /> Thêm sự kiện
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Tìm theo tên sự kiện..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full table-fixed">
          <thead className="bg-gray-50 text-gray-600 text-sm">
            <tr>
              <th className="px-6 py-3 w-1/2 text-left">Tên sự kiện</th>
              <th className="px-6 py-3 w-1/4 text-left">Ngày diễn ra</th>
              <th className="px-6 py-3 w-1/4 text-center">Thao tác</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {paginated.map((ev) => (
              <tr key={ev.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium truncate">{ev.name}</td>
                <td className="px-6 py-4 text-gray-700">
                  {new Date(ev.date).toLocaleDateString("vi-VN")}
                </td>

                <td className="px-6 py-4 flex items-center justify-center gap-3">
                  <button
                    onClick={() => openModal(ev)}
                    className="p-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-700 rounded-lg transition"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => deleteEvent(ev.id)}
                    className="p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}

            {paginated.length === 0 && (
              <tr>
                <td colSpan={3} className="text-center py-6 text-gray-500">
                  Không tìm thấy sự kiện nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between pt-4">
        <p className="text-sm text-gray-500">
          Hiển thị {paginated.length} / {filtered.length} sự kiện
        </p>

        <div className="flex items-center gap-2">
          <button
            disabled={page === 1}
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

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50"
          >
            &gt;
          </button>
        </div>
      </div>

      {/* Modal Add/Edit */}
      {isModalOpen && modalData && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-[400px] space-y-4">
            <h3 className="text-lg font-bold">
              {events.some((ev) => ev.id === modalData.id)
                ? "Sửa sự kiện"
                : "Thêm sự kiện"}
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-600">Tên sự kiện</label>
                <input
                  className="w-full border p-2 rounded mt-1"
                  placeholder="Tên sự kiện..."
                  value={modalData.name}
                  onChange={(e) =>
                    setModalData({ ...modalData, name: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Ngày diễn ra</label>
                <input
                  type="date"
                  className="w-full border p-2 rounded mt-1"
                  value={modalData.date}
                  onChange={(e) =>
                    setModalData({ ...modalData, date: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              >
                Hủy
              </button>
              <button
                onClick={saveEvent}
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
