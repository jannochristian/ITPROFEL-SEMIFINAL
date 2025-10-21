import { useState } from "react";

export default function GradesPage() {
  const [grade, setGrade] = useState("");
  const [result, setResult] = useState("");

  const checkGrade = () => {
    if (!grade) return;
    if (grade >= 75) setResult("Passed ✅");
    else setResult("Failed ❌");
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">Grades</h1>
      <input
        type="number"
        placeholder="Enter grade"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
        className="border p-2 rounded mr-2"
      />
      <button
        onClick={checkGrade}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Check
      </button>
      {result && (
        <p className="mt-4 text-xl font-semibold text-gray-700">{result}</p>
      )}
    </div>
  );
}
	import { useState } from "react";

export default function GradesPage() {
  const [grade, setGrade] = useState("");
  const [result, setResult] = useState("");

  const checkGrade = () => {
    if (!grade) return;
    if (grade >= 75) setResult("Passed ✅");
    else setResult("Failed ❌");
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">Grades</h1>
      <input
        type="number"
        placeholder="Enter grade"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
        className="border p-2 rounded mr-2"
      />
      <button
        onClick={checkGrade}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Check
      </button>
      {result && (
        <p className="mt-4 text-xl font-semibold text-gray-700">{result}</p>
      )}
    </div>
  );
}
