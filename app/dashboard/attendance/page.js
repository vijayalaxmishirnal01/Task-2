"use client";

import { useState, useEffect } from "react";
import { db } from "../../firebase";
import { collection, addDoc, onSnapshot } from "firebase/firestore";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function AttendancePage() {
  const [attendance, setAttendance] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedEmp, setSelectedEmp] = useState("");
  const [filter, setFilter] = useState("today");

  // 📊 Fetch Attendance
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "attendance"), (snap) => {
      const data = snap.docs.map((doc) => doc.data());
      setAttendance(data);
    });

    return () => unsub();
  }, []);

  // 👨‍💼 Fetch Employees
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "crm-admin"), (snap) => {
      const data = snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setEmployees(data);
    });

    return () => unsub();
  }, []);

  // ✅ Mark Attendance
  const markAttendance = async (status) => {
    if (!selectedEmp) {
      alert("Select employee");
      return;
    }

    await addDoc(collection(db, "attendance"), {
      name: selectedEmp,
      status,
      date: new Date().toLocaleDateString(),
      fullDate: new Date(),
    });

    setSelectedEmp("");
  };

  // 📅 Filter Logic
  const filteredData = attendance.filter((a) => {
    const today = new Date().toLocaleDateString();

    if (filter === "today") {
      return a.date === today;
    }

    if (filter === "month") {
      const d = new Date(a.fullDate?.seconds * 1000);
      const now = new Date();
      return (
        d.getMonth() === now.getMonth() &&
        d.getFullYear() === now.getFullYear()
      );
    }

    return true;
  });

  // 📊 Chart Data
  const presentCount = filteredData.filter((a) => a.status === "Present").length;
  const absentCount = filteredData.filter((a) => a.status === "Absent").length;

  const chartData = [
    { name: "Present", value: presentCount },
    { name: "Absent", value: absentCount },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Attendance 📅</h1>

      {/* 🔽 Dropdown + Buttons */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">

        <select
          value={selectedEmp}
          onChange={(e) => setSelectedEmp(e.target.value)}
          className="border p-2 rounded w-full md:w-64"
        >
          <option value="">Select Employee</option>

          {employees.map((emp) => (
            <option key={emp.id} value={emp.name}>
              {emp.name}
            </option>
          ))}
        </select>

        <button
          onClick={() => markAttendance("Present")}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Present
        </button>

        <button
          onClick={() => markAttendance("Absent")}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Absent
        </button>
      </div>

      {/* 📅 Filter Buttons */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setFilter("today")}
          className={`px-4 py-2 rounded ${
            filter === "today" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          Today
        </button>

        <button
          onClick={() => setFilter("month")}
          className={`px-4 py-2 rounded ${
            filter === "month" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          This Month
        </button>
      </div>

      {/* 📊 Pie Chart */}
      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="text-xl font-bold mb-4">Attendance Chart 📊</h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={chartData} dataKey="value" label>
              <Cell fill="#22c55e" />
              <Cell fill="#ef4444" />
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* 📋 Table */}
      <div className="overflow-x-auto">
        <table className="w-full bg-white shadow rounded">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2">Name</th>
              <th className="p-2">Status</th>
              <th className="p-2">Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.map((a, i) => (
              <tr key={i} className="text-center border-t">
                <td className="p-2">{a.name}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 rounded text-white ${
                      a.status === "Present"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}
                  >
                    {a.status}
                  </span>
                </td>
                <td className="p-2">{a.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}