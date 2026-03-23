"use client";

import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [totalDepartments, setTotalDepartments] = useState(0);
  const [totalSalary, setTotalSalary] = useState(0);

  const [leaveData, setLeaveData] = useState([
    { name: "Approved", value: 0 },
    { name: "Rejected", value: 0 },
  ]);

  const [salaryChart, setSalaryChart] = useState([]);

  useEffect(() => {
    // Employees
    const unsubEmp = onSnapshot(collection(db, "crm-admin"), (snapshot) => {
      const data = snapshot.docs.map((doc) => doc.data());
      const activeEmp = data.filter(
        (emp) => emp.status !== "Deleted" || !emp.status
      );
      setTotalEmployees(activeEmp.length);
    });

    // Departments
    const unsubDept = onSnapshot(collection(db, "departments"), (snapshot) => {
      const data = snapshot.docs.map((doc) => doc.data());
      const activeDept = data.filter(
        (d) => d.status !== "Deleted" || !d.status
      );
      setTotalDepartments(activeDept.length);
    });

    // Salary total + chart
    const unsubSalary = onSnapshot(collection(db, "salary"), (snap) => {
      const data = snap.docs.map((doc) => doc.data());

      // Total salary
      const total = data.reduce((sum, s) => sum + (s.amount || 0), 0);
      setTotalSalary(total);

      // Monthly chart
      const map = {};
      data.forEach((s) => {
        const month = new Date().toLocaleString("default", {
          month: "short",
        });
        map[month] = (map[month] || 0) + (s.amount || 0);
      });

      const formatted = Object.keys(map).map((key) => ({
        name: key,
        value: map[key],
      }));

      setSalaryChart(formatted);
    });

    // Leaves Pie Chart
    const unsubLeaves = onSnapshot(collection(db, "leaves"), (snap) => {
      let approved = 0;
      let rejected = 0;

      snap.docs.forEach((doc) => {
        const data = doc.data();
        if (data.status === "Approved") approved++;
        if (data.status === "Rejected") rejected++;
      });

      setLeaveData([
        { name: "Approved", value: approved },
        { name: "Rejected", value: rejected },
      ]);
    });

    return () => {
      unsubEmp();
      unsubDept();
      unsubSalary();
      unsubLeaves();
    };
  }, []);

  // Bar chart (summary)
  const summaryData = [
    { name: "Employees", value: totalEmployees },
    { name: "Departments", value: totalDepartments },
    { name: "Salary", value: totalSalary },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-700">
        Admin Dashboard 📊
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-500 text-white p-6 rounded-2xl">
          <h2>Total Employees</h2>
          <p className="text-3xl">{totalEmployees}</p>
        </div>

        <div className="bg-green-500 text-white p-6 rounded-2xl">
          <h2>Total Departments</h2>
          <p className="text-3xl">{totalDepartments}</p>
        </div>

        <div className="bg-red-500 text-white p-6 rounded-2xl">
          <h2>Total Salary</h2>
          <p className="text-3xl">₹ {totalSalary}</p>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* 📊 Bar Chart */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-4">Overview 📊</h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={summaryData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 🥧 Pie Chart */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-4">Leaves 🌴</h2>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={leaveData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                <Cell fill="#22c55e" />
                <Cell fill="#ef4444" />
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* 📈 Salary Chart Full Width */}
      <div className="mt-10 bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Salary Trend 📈</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={salaryChart}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#8b5cf6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}