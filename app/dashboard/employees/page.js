"use client";

import Link from "next/link";
import { useState } from "react";
import EmployeeTable from "../EmployeeTable";

export default function EmployeesPage() {
  const [search, setSearch] = useState(""); 

  return (
    <div className="p-3 md:p-6">
      <h1 className="text-xl md:text-2xl font-bold mb-4">
        Manage Employees
      </h1>

      <div className="flex flex-col md:flex-row md:justify-between gap-3 mb-4">
        
        <input
          placeholder="Search "
          value={search}  // now defined
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded w-full md:w-1/3 focus:ring-2 focus:ring-teal-400"
        />

        <Link href="/dashboard/employees/add">
          <button className="bg-teal-600 text-white px-4 py-2 rounded w-full md:w-auto">
            Add New Employee
          </button>
        </Link>
      </div>

      <EmployeeTable search={search} />
    </div>
  );
}