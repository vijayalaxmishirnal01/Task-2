"use client";

import { useState } from "react";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

export default function EmployeeLeavePage() {
  const [form, setForm] = useState({
    name: "",
    reason: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.reason) {
      alert("Fill all fields");
      return;
    }

    await addDoc(collection(db, "leaves"), {
      ...form,
      status: "Pending", //important
      date: new Date().toLocaleDateString(),
    });

    alert("Leave Applied Successfully");

    setForm({ name: "", reason: "" });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Apply Leave 🌴</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-80">

        <input
          placeholder="Your Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          className="border p-2 rounded"
        />

        <input
          placeholder="Reason"
          value={form.reason}
          onChange={(e) =>
            setForm({ ...form, reason: e.target.value })
          }
          className="border p-2 rounded"
        />

        <button className="bg-green-600 text-white py-2 rounded">
          Apply Leave
        </button>

      </form>
    </div>
  );
}