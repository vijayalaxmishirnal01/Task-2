"use client";

import { useEffect, useState } from "react";
import { db } from "../firebase";
import { useRouter } from "next/navigation";
import {
  collection,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

export default function EmployeeTable({ search }) {
  const [employees, setEmployees] = useState([]);
  const [selectedEmp, setSelectedEmp] = useState(null);
  const router = useRouter();


  //Real-time fetch
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "crm-admin"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setEmployees(data);
    });

    return () => unsub();
  }, []);

  // Delete
  const handleDelete = async (id) => {
  if (confirm("Are you sure?")) {
    await updateDoc(doc(db, "crm-admin", id), {
      status: "Deleted",
    });
  }
};

  // Toggle Status
  const toggleStatus = async (emp) => {
    await updateDoc(doc(db, "crm-admin", emp.id), {
      status: emp.status === "Active" ? "Inactive" : "Active",
    });
  };

  // Search Filter
  const filteredEmployees = employees
  .filter((emp) => emp.status !== "Deleted") // hide deleted
  .filter((emp) =>
    emp.id.toLowerCase().includes(search.toLowerCase()) ||
    emp.name?.toLowerCase().includes(search.toLowerCase()) ||
    emp.email?.toLowerCase().includes(search.toLowerCase()) ||
    emp.role?.toLowerCase().includes(search.toLowerCase())
  );

  return (
  <div className="mt-6">

    {/* Table */}
    <div className="hidden md:block overflow-x-auto">
      <table className="min-w-full border border-gray-300 bg-white shadow rounded">
        <thead>
          <tr className="bg-gray-200">
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">Email</th>
            <th className="px-4 py-2 border">Role</th>
            <th className="px-4 py-2 border">Status</th>
            <th className="px-4 py-2 border">Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.length > 0 ? (
            filteredEmployees.map((emp) => (
              <tr key={emp.id} className="text-center border-b">
                <td className="px-4 py-2 border">{emp.name}</td>
                <td className="px-4 py-2 border">{emp.email}</td>
                <td className="px-4 py-2 border">{emp.role}</td>

                <td
                  className={`px-4 py-2 border cursor-pointer font-semibold ${
                    emp.status === "Active"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                  onClick={() => toggleStatus(emp)}
                >
                  {emp.status}
                </td>

                <td className="px-4 py-2 border">
                  <div className="flex gap-2 justify-center">

                    <button
                      onClick={() => handleDelete(emp.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>

                    <button
                      onClick={() => setSelectedEmp(emp)}
                      className="bg-blue-500 text-white px-2 py-1 rounded"
                    >
                      View
                    </button>

                    <button
                      onClick={() => router.push(`/dashboard/employees/edit/${emp.id}`)}
                      className="bg-green-500 text-white px-2 py-1 rounded text-xs md:text-sm"
                    >
                      Edit
                    </button>

                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center p-4">
                ❌ No Employee Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* ✅ Modal MUST be inside return */}
    {selectedEmp && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-xl w-80 shadow-xl">

          <h2 className="text-xl font-bold mb-4 text-center">
            Employee Details 👁
          </h2>

          <p><b>Name:</b> {selectedEmp.name}</p>
          <p><b>Email:</b> {selectedEmp.email}</p>
          <p><b>Role:</b> {selectedEmp.role}</p>
          <p><b>Status:</b> {selectedEmp.status}</p>

          <button
            onClick={() => setSelectedEmp(null)}
            className="mt-4 w-full bg-red-500 text-white py-2 rounded"
          >
            Close
          </button>
        </div>
      </div>
    )}

  </div>
);

}