"use client";

import { useEffect, useState } from "react";
import { db } from "../../../../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useRouter, useParams } from "next/navigation";

export default function EditEmployee() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    status: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const snap = await getDoc(doc(db, "crm-admin", id));
    if (snap.exists()) {
      setForm(snap.data());
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    await updateDoc(doc(db, "crm-admin", id), form);
    alert("Updated Successfully");
    router.push("/dashboard/employees");
  };

  return (
    <div className="p-6 flex justify-center">
      <form
        onSubmit={handleUpdate}
        className="bg-white p-6 rounded-xl shadow-lg w-80 flex flex-col gap-3"
      >
        <h2 className="text-xl font-bold text-center">
          Edit Employee ✏️
        </h2>

        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Name"
          className="border p-2 rounded"
        />

        <input
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Email"
          className="border p-2 rounded"
        />

        <input
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          placeholder="Role"
          className="border p-2 rounded"
        />

        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
          className="border p-2 rounded"
        >
          <option>Active</option>
          <option>Inactive</option>
        </select>

        <button className="bg-green-600 text-white py-2 rounded">
          Update
        </button>
      </form>
    </div>
  );
}