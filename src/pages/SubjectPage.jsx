import { useState } from "react";

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState([]);
  const [subject, setSubject] = useState("");

  const addSubject = () => {
    if (subject.trim() === "") return;
    setSubjects([...subjects, subject]);
    setSubject("");
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">Subjects</h1>
      <input
        type="text"
        placeholder="Enter subject name"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="border p-2 rounded mr-2"
      />
      <button
        onClick={addSubject}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add
      </button>

      <ul className="mt-4 space-y-2">
        {subjects.map((s, i) => (
          <li key={i} className="bg-white shadow p-2 w-1/3 mx-auto rounded">
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
