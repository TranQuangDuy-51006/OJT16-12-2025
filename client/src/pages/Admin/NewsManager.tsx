import React, { useState } from "react";
import { Newspaper, Calendar, Plus, Search, Pencil, Trash2 } from "lucide-react";

interface NewsItem {
  id: number;
  title: string;
  date: string;
}

export default function NewsManager() {
  const [news, setNews] = useState<NewsItem[]>([
    { id: 1, title: "Giảm 50% ngày thứ 3", date: "2024-05-12" },
    { id: 2, title: "Ra mắt phòng chiếu IMAX", date: "2024-05-10" },
    { id: 3, title: "Tuần lễ phim hè 2024", date: "2024-05-22" },
    { id: 4, title: "Miễn phí vé cho trẻ em", date: "2024-06-01" },
    { id: 5, title: "Combo bắp nước chỉ 49K", date: "2024-06-10" },
    { id: 6, title: "Đêm phim kinh dị 18+", date: "2024-06-20" },
  ]);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 4;

  const [modalData, setModalData] = useState<NewsItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter
  const filtered = news.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const openModal = (item?: NewsItem) => {
    if (item) {
      setModalData(item);
    } else {
      setModalData({
        id: Date.now(),
        title: "",
        date: "",
      });
    }
    setIsModalOpen(true);
  };

  const saveNews = () => {
    if (!modalData) return;
    const exists = news.some((n) => n.id === modalData.id);

    if (exists) {
      setNews(news.map((n) => (n.id === modalData.id ? modalData : n)));
    } else {
      setNews([...news, modalData]);
    }
    setIsModalOpen(false);
  };

  const deleteNews = (id: number) => {
    if (window.confirm("Bạn có chắc muốn xoá tin này?")) {
      setNews(news.filter((n) => n.id !== id));
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Newspaper className="w-6 h-6 text-blue-600" />
          Tin tức & Khuyến mãi
        </h2>

        <button
          onClick={() => openModal()}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Thêm tin
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Tìm theo tiêu đề tin tức..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* News Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {paginated.map((n) => (
          <div
            key={n.id}
            className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all bg-white flex flex-col justify-between gap-3"
          >
            <div className="flex justify-between items-start gap-3">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 text-lg line-clamp-2">
                  {n.title}
                </h3>
                <p className="text-gray-500 text-sm mt-2 flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  {new Date(n.date).toLocaleDateString("vi-VN")}
                </p>
              </div>

            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => openModal(n)}
                className="px-3 py-1.5 rounded-lg bg-yellow-100 hover:bg-yellow-200 text-yellow-700 flex items-center gap-1 text-sm transition"
              >
                <Pencil className="w-4 h-4" />
                Sửa
              </button>
              <button
                onClick={() => deleteNews(n.id)}
                className="px-3 py-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-600 flex items-center gap-1 text-sm transition"
              >
                <Trash2 className="w-4 h-4" />
                Xoá
              </button>
            </div>
          </div>
        ))}

        {paginated.length === 0 && (
          <div className="col-span-full text-center text-gray-500 py-10 border rounded-xl">
            Không tìm thấy tin tức nào.
          </div>
        )}
      </div>

      {/* Pagination – giống MovieManager */}
      <div className="flex items-center justify-between pt-4">
        <p className="text-sm text-gray-500">
          Hiển thị {paginated.length} / {filtered.length} tin tức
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

      {/* Modal Add/Edit */}
      {isModalOpen && modalData && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-[400px] space-y-4">
            <h3 className="text-lg font-bold">
              {news.some((n) => n.id === modalData.id)
                ? "Sửa tin tức"
                : "Thêm tin tức"}
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-600">Tiêu đề</label>
                <input
                  className="w-full border p-2 rounded mt-1"
                  placeholder="Tiêu đề tin tức..."
                  value={modalData.title}
                  onChange={(e) =>
                    setModalData({ ...modalData, title: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Ngày đăng</label>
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
                onClick={saveNews}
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
