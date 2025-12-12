import React, { useState } from "react";
import { DollarSign, Plus, Search, Pencil, Trash2 } from "lucide-react";

interface TicketPrice {
  id: number;
  seatType: string;
  type: string;
  price: number;
}

export default function TicketPriceManager() {
  const [prices, setPrices] = useState<TicketPrice[]>([
    { id: 1, seatType: "Thường", type: "2D", price: 80000 },
    { id: 2, seatType: "VIP", type: "2D", price: 120000 },
    { id: 3, seatType: "Thường", type: "3D", price: 100000 },
    { id: 4, seatType: "VIP", type: "3D", price: 150000 },
    { id: 5, seatType: "Ghế đôi (Couple)", type: "2D", price: 160000 },
  ]);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const [modalData, setModalData] = useState<TicketPrice | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Lọc theo loại ghế / định dạng
  const filtered = prices.filter(
    (p) =>
      p.seatType.toLowerCase().includes(search.toLowerCase()) ||
      p.type.toLowerCase().includes(search.toLowerCase())
  );

  // Phân trang
  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const openModal = (price?: TicketPrice) => {
    if (price) {
      setModalData(price);
    } else {
      setModalData({
        id: Date.now(),
        seatType: "",
        type: "2D",
        price: 0,
      });
    }
    setIsModalOpen(true);
  };

  const savePrice = () => {
    if (!modalData) return;

    const exists = prices.some((p) => p.id === modalData.id);
    if (exists) {
      setPrices(prices.map((p) => (p.id === modalData.id ? modalData : p)));
    } else {
      setPrices([...prices, modalData]);
    }
    setIsModalOpen(false);
  };

  const deletePrice = (id: number) => {
    if (window.confirm("Bạn có chắc muốn xoá giá vé này?")) {
      setPrices(prices.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <DollarSign className="w-6 h-6 text-blue-600" />
          Quản lý giá vé
        </h2>

        <button
          onClick={() => openModal()}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Thêm giá vé
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Tìm theo loại ghế hoặc định dạng..."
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
              <th className="px-6 py-3 text-left w-1/4">Loại ghế</th>
              <th className="px-6 py-3 text-left w-1/4">Định dạng</th>
              <th className="px-6 py-3 text-left w-1/4">Giá</th>
              <th className="px-6 py-3 text-center w-1/4">Thao tác</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {paginated.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium truncate">
                  {p.seatType}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      p.type === "3D"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {p.type}
                  </span>
                </td>

                <td className="px-6 py-4 font-medium text-gray-700">
                  {p.price.toLocaleString()}đ
                </td>

                <td className="px-6 py-4 flex items-center justify-center gap-3">
                  <button
                    onClick={() => openModal(p)}
                    className="p-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-700 rounded-lg transition"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => deletePrice(p.id)}
                    className="p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}

            {paginated.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="text-center py-6 text-gray-500"
                >
                  Không tìm thấy giá vé nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between pt-4">
        <p className="text-sm text-gray-500">
          Hiển thị {paginated.length} / {filtered.length} giá vé
        </p>

        <div className="flex items-center gap-2">
          <button
            className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            &lt;
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={`px-3 py-1 border rounded transition ${
                page === i + 1
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-100"
              }`}
              onClick={() => setPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50"
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            &gt;
          </button>
        </div>
      </div>

      {/* Modal Add / Edit */}
      {isModalOpen && modalData && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-[400px] space-y-4">
            <h3 className="text-lg font-bold">
              {prices.some((p) => p.id === modalData.id)
                ? "Sửa giá vé"
                : "Thêm giá vé"}
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-600">Loại ghế</label>
                <input
                  className="w-full border p-2 rounded mt-1"
                  placeholder="Thường, VIP, Ghế đôi..."
                  value={modalData.seatType}
                  onChange={(e) =>
                    setModalData({ ...modalData, seatType: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Định dạng</label>
                <select
                  className="w-full border p-2 rounded mt-1"
                  value={modalData.type}
                  onChange={(e) =>
                    setModalData({ ...modalData, type: e.target.value })
                  }
                >
                  <option value="2D">2D</option>
                  <option value="3D">3D</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-600">Giá (VNĐ)</label>
                <input
                  type="number"
                  className="w-full border p-2 rounded mt-1"
                  value={modalData.price}
                  onChange={(e) =>
                    setModalData({
                      ...modalData,
                      price: Number(e.target.value),
                    })
                  }
                  min={0}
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
                onClick={savePrice}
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
