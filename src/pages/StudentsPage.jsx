import { useState } from "react";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");

  const addStudent = () => {
    if (!name) return;
    setStudents([...students, name]);
    setName("");
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">Students</h1>
      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded mr-2"
      />
      <button
        onClick={addStudent}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add
      </button>

      <ul className="mt-4 space-y-2">
        {students.map((s, i) => (
          <li key={i} className="bg-white rounded shadow p-2 mx-auto w-1/3">
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
