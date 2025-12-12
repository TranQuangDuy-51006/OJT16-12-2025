import React, { useState } from "react";
import {
  Home,
  Film,
  Users,
  Calendar,
  Ticket,
  DollarSign,
  Newspaper,
  Gift,
  Menu,
  X,
  Settings,
  LogOut,
} from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

export default function AdminLayout() {
  const [open, setOpen] = useState(true);

  const menu = [
    { id: "dashboard", label: "Tổng quan", icon: Home, path: "/admin/dashboard" },
    { id: "movies", label: "Phim", icon: Film, path: "/admin/movies" },
    { id: "users", label: "Người dùng", icon: Users, path: "/admin/users" },
    { id: "showtimes", label: "Lịch chiếu", icon: Calendar, path: "/admin/showtimes" },
    { id: "bookings", label: "Đặt vé", icon: Ticket, path: "/admin/bookings" },
    { id: "prices", label: "Giá vé", icon: DollarSign, path: "/admin/prices" },
    { id: "news", label: "Tin tức", icon: Newspaper, path: "/admin/news" },
    { id: "festival", label: "Sự kiện", icon: Gift, path: "/admin/festival" },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`${
          open ? "w-64" : "w-20"
        } bg-gray-900 text-white transition-all duration-300 flex flex-col`}
      >
        {/* Top */}
        <div className="p-5 flex items-center justify-between border-b border-gray-700">
          {open && <h2 className="text-xl font-bold">🎬 Manager Cinema </h2>}
          <button onClick={() => setOpen(!open)} className="p-2 hover:bg-gray-700 rounded">
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 px-3 py-4 space-y-2">
          {menu.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-3 py-3 rounded-lg text-sm transition ${
                    isActive ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-800"
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                {open && <span className="ml-3">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* User Info */}
        <div className="p-4 border-t border-gray-700">
          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/150?img=32"
              className="w-10 h-10 rounded-full border border-white"
              alt="avatar"
            />
            {open && (
              <div>
                <p className="font-semibold">Admin</p>
                <p className="text-xs text-gray-400">administrator</p>
              </div>
            )}
          </div>

          {open && (
            <div className="mt-4 space-y-2">
              <button className="w-full flex items-center gap-2 text-gray-300 hover:text-white">
                <Settings className="w-4 h-4" /> Cài đặt
              </button>
              <button className="w-full flex items-center gap-2 text-red-400 hover:text-red-300">
                <LogOut className="w-4 h-4" /> Đăng xuất
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <div className="p-6 border-b bg-white shadow-sm">
          <h1 className="text-2xl font-bold">Hệ thống quản lý National Cinema Center </h1>
        </div>

        {/* Render các trang con */}
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
