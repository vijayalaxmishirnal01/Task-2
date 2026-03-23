"use client";

import { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, addDoc, onSnapshot } from "firebase/firestore";

export default function SalaryPage() {
  const [salary, setSalary] = useState([]);
  const [form, setForm] = useState({
    name: "",
    amount: "",
  });

  // Fetch
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "salary"), (snap) => {
      const data = snap.docs.map((doc) => doc.data());
      setSalary(data);
    });

    return () => unsub();
  }, []);

  // Add Salary
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.amount) return alert("Fill all fields");

    await addDoc(collection(db, "salary"), {
      ...form,
      amount: Number(form.amount),
    });

    setForm({ name: "", amount: "" });
  };

  // Total Salary
  const total = salary.reduce((sum, s) => sum + s.amount, 0);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Salary 💰</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
        <input
          placeholder="Employee Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          className="border p-2 rounded"
        />

        <input
          placeholder="Amount"
          type="number"
          value={form.amount}
          onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
          }
          className="border p-2 rounded"
        />

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Add
        </button>
      </form>

      <h2 className="text-xl font-bold mb-4">
        Total Salary: ₹ {total}
      </h2>

      {/* List */}
      <ul>
        {salary.map((s, i) => (
          <li key={i}>
            {s.name} - ₹ {s.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}