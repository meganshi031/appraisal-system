"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Router } from "next/router";
import { useState, useEffect } from "react";

export default function EmployeePage() {
  const router = useRouter();
  const [employees, setEmployees] = useState<any[]>([]);
  const [departments, setDepartments] = useState<string[]>([
    "Web Development",
    "Mobile Development",
    "UI/UX Design",
    "Quality Assurance",
    "Project Management",
    "Human Resources",
    "Sales & Marketing",
    "Finance & Accounting",
    "Customer Support",
    "IT & Infrastructure",
  ]);
  const [form, setForm] = useState({
    employeeId: "",
    name: "",
    empCode: "",
    designation: "",
    department: "",
    managerName: "Charlie Brown", // auto-linked for demo
    appraisalPeriod: "Jan – Dec 2024",
  });

  // Hardcoded employees (demo project)
  useEffect(() => {
    setEmployees([
      { _id: "1", name: "Alice Johnson", designation: "Software Engineer", empCode: "101" },
      { _id: "2", name: "Bob Smith", designation: "UI/UX Designer", empCode: "112" },
      { _id: "3", name: "Charlie Brown", designation: "Project Manager", empCode: "213" },
    ]);
  }, []);

  const handleEmployeeSelect = (id: string) => {
    setForm((prev) => ({ ...prev, employeeId: id }));

    if (id) {
      const selected = employees.find((emp) => emp._id === id);
      if (selected) {
        setForm((prev) => ({
          ...prev,
          employeeId: selected._id,
          name: selected.name,
          empCode: selected.empCode,
          designation: selected.designation,
        }));
      }
    } else {
      // Reset if "-- Select Employee --"
      setForm((prev) => ({
        ...prev,
        employeeId: "",
        name: "",
        empCode: "",
        designation: "",
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    // alert("✅ Basic Details submitted!");
 
   
    setForm({
      employeeId: "",
      name: "",
      empCode: "",
      designation: "",
      department: "",
      managerName: "Charlie Brown",
      appraisalPeriod: "Jan – Dec 2024",
    });
   
  };

  return (
    <main className="flex min-h-screen text-gray-800 items-center justify-center bg-gray-100 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-md"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">
          Employee Appraisal – Step 1: Basic Details
        </h1>

        {/* Predefined Employee Dropdown */}
        <label className="block mb-2 font-medium">Employee Name</label>
        <select
          value={form.employeeId}
          onChange={(e) => handleEmployeeSelect(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        >
          <option value="">-- Select Employee --</option>
          {employees.map((emp) => (
            <option key={emp._id} value={emp._id}>
              {emp.name} ({emp.designation}) - {emp.empCode}
            </option>
          ))}
        </select>

        <p className="text-gray-500 text-sm mb-4">
          Or enter manually if not in the list:
        </p>

        {/* Manual / Auto-filled fields */}
        <input
          type="text"
          placeholder="Enter Employee Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full p-2 border rounded mb-4"
        />

        <label className="block mb-2 font-medium">Employee ID</label>
        <input
          type="text"
          placeholder="EMP123"
          value={form.empCode}
          onChange={(e) => setForm({ ...form, empCode: e.target.value })}
          className="w-full p-2 border rounded mb-4"
        />

        <label className="block mb-2 font-medium">Designation / Job Title</label>
        <input
          type="text"
          placeholder="Software Engineer"
          value={form.designation}
          onChange={(e) => setForm({ ...form, designation: e.target.value })}
          className="w-full p-2 border rounded mb-4"
        />

        <label className="block mb-2 font-medium">Department / Project Name</label>
        <select
          value={form.department}
          onChange={(e) => setForm({ ...form, department: e.target.value })}
          className="w-full p-2 border rounded mb-4"
        >
          <option value="">-- Select Department --</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <label className="block mb-2 font-medium">Manager’s Name</label>
        <input
          type="text"
          value={form.managerName}
          readOnly
          className="w-full p-2 border rounded bg-gray-100 mb-4"
        />

        <label className="block mb-2 font-medium">Appraisal Period</label>
        <input
          type="text"
          value={form.appraisalPeriod}
          onChange={(e) => setForm({ ...form, appraisalPeriod: e.target.value })}
          className="w-full p-2 border rounded mb-6"
        />
   <Link href="/questionnaire" >
        <button
          type="submit"
          className="w-full bg-[#05203d] hover:bg-[#0c4079] text-white font-semibold py-3 rounded-lg transition"
        >
          Save Basic Details
        </button>
      </Link>
      </form>
    </main>
  );
}
