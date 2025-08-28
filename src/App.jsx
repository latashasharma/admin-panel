// src/App.jsx
import { useState } from "react";
import { Menu, LogOut } from "lucide-react";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`${sidebarOpen ? "w-64" : "w-16"
          } bg-blue-600 text-white transition-all duration-300`}
      >
        <div className="flex items-center justify-between p-4">
          <h1 className={`${sidebarOpen ? "block" : "hidden"} text-xl font-bold`}>
            Admin Panel
          </h1>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu />
          </button>
        </div>
        <ul className="mt-6 space-y-4 p-2">
          <li className="hover:bg-blue-500 p-2 rounded cursor-pointer">
            Dashboard
          </li>
          <li className="hover:bg-blue-500 p-2 rounded cursor-pointer">
            User Management
          </li>
          <li className="hover:bg-blue-500 p-2 rounded cursor-pointer">
            Enquiries
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <div className="flex items-center justify-between bg-white shadow p-4">
          <h2 className="text-xl font-semibold">Dashboard</h2>
          <button className="flex items-center gap-2 text-red-600 font-semibold">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        {/* Content */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">Users: 120</div>
          <div className="bg-white p-6 rounded-xl shadow">Enquiries: 45</div>
          <div className="bg-white p-6 rounded-xl shadow">Staff: 10</div>
        </div>
      </div>
    </div>
  );
}
