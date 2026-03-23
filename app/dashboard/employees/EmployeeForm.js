"use client";
import { useState } from "react";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

export default function EmployeeForm({ closeModal }) {
  const [data, setData] = useState({
    name: "",
    email: "",
    role: "",
    status: "Active",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.name || !data.email || !data.role) {
      alert("Please fill all fields");
      return;
    }

    try {
      await addDoc(collection(db, "crm-admin"), data);
      alert("Employee added successfully!");

      setData({ name: "", email: "", role: "", status: "Active" });

      if (closeModal) closeModal();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 p-6 bg-white rounded-xl shadow-lg w-full max-w-md mx-auto"
    >
      <h2 className="text-xl font-bold text-center">Add Employee</h2>

      <input name="name" placeholder="Name" value={data.name} onChange={handleChange} className="border p-2 rounded" />
      <input name="email" placeholder="Email" value={data.email} onChange={handleChange} className="border p-2 rounded" />
      <input name="role" placeholder="Role" value={data.role} onChange={handleChange} className="border p-2 rounded" />

      <select name="status" value={data.status} onChange={handleChange} className="border p-2 rounded">
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

      <button className="bg-teal-600 text-white py-2 rounded">
        Add Employee
      </button>
    </form>
  );
}