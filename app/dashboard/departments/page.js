"use client";

import { useEffect, useState } from "react";
import { db } from "../../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  updateDoc,
  doc,
} from "firebase/firestore";

export default function DepartmentsPage() {
  const [deptName, setDeptName] = useState("");
  const [departments, setDepartments] = useState([]);

  // Real-time fetch
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "departments"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setDepartments(data);
    });

    return () => unsub();
  }, []);

  // ➕ Add Department
  const addDepartment = async (e) => {
    e.preventDefault();

    if (!deptName) return alert("Enter department name");

    await addDoc(collection(db, "departments"), {
      name: deptName,
      status: "Active",
    });

    setDeptName("");
  };

  // 🗑 Soft Delete
  const deleteDepartment = async (id) => {
    await updateDoc(doc(db, "departments", id), {
      status: "Deleted",
    });
  };

  // Filter Deleted
  const activeDepartments = departments.filter(
    (d) => d.status !== "Deleted"
  );

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        Departments 🏢
      </h1>

      {/* Add Form */}
      <form
        onSubmit={addDepartment}
        className="flex gap-3 mb-6"
      >
        <input
          value={deptName}
          onChange={(e) => setDeptName(e.target.value)}
          placeholder="Enter Department Name"
          className="border px-3 py-2 rounded w-1/3"
        />

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Add
        </button>
      </form>

      {/* Table */}
      <table className="w-full border bg-white shadow rounded">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Department Name</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>

        <tbody>
          {activeDepartments.length > 0 ? (
            activeDepartments.map((dept) => (
              <tr key={dept.id} className="text-center border-t">
                <td className="p-2 border">{dept.name}</td>
                <td className="p-2 border">
                  <button
                    onClick={() => deleteDepartment(dept.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="2" className="p-4 text-center">
                No Departments Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}