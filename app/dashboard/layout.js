"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    router.push("/");
  };

  return (
    <div className="flex h-screen bg-gradient-to-r from-purple-500 via-pink-500 to-red-500">

      {/* 🔥 Sidebar */}
      <div
        className={`fixed md:static top-0 left-0 h-full w-64 bg-white/20 backdrop-blur-lg text-white p-5 shadow-lg transform transition-transform duration-300 z-50 
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Employee System
        </h2>

        <ul className="space-y-3">
          <li>
            <Link href="/dashboard" className="block p-2 rounded hover:bg-white/30">
              🏠 Dashboard
            </Link>
          </li>

          <li>
            <Link href="/dashboard/employees" className="block p-2 rounded hover:bg-white/30">
              👨‍💼 Employees
            </Link>
          </li>

          <li>
            <Link href="/dashboard/departments" className="block p-2 rounded hover:bg-white/30">
              🏢 Departments
            </Link>
          </li>

          <li>
            <Link href="/dashboard/attendance" className="block p-2 rounded hover:bg-white/30">
              📅 Attendance
            </Link>
          </li>

          <li>
            <Link href="/dashboard/leaves" className="block p-2 rounded hover:bg-white/30">
              🌴 Leaves
            </Link>
          </li>

          <li>
            <Link href="/dashboard/salary" className="block p-2 rounded hover:bg-white/30">
              💰 Salary
            </Link>
          </li>
        </ul>
      </div>

      {/* 🔥 Overlay (mobile) */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 md:hidden"
          onClick={() => setOpen(false)}
        ></div>
      )}

      {/* 🔥 Main Content */}
      <div className="flex-1 flex flex-col w-full">

        {/* 🔝 Top Bar */}
        <div className="flex justify-between items-center bg-white/20 backdrop-blur-lg text-white p-4 shadow-md">

          {/* ☰ Menu Button (mobile) */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(true)}
          >
            ☰
          </button>

          <h2 className="text-lg font-semibold">Welcome, Admin 👋</h2>

          <button
            onClick={handleLogout}
            className="bg-black/70 px-4 py-1 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        {/* 📦 Content */}
        <div className="p-4 md:p-6 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-xl p-4 md:p-6 min-h-full">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}