"use client";

import { useState } from "react";
import CodeEditor from "./components/CodeEditer";
import ReactMarkdown from "react-markdown";

export default function Home() {
  const [code, setCode] = useState("");
  const [review, setReview] = useState("");
const [loading, setLoading] = useState(false);

  const handleReview = async () => {
  setLoading(true);

  const res = await fetch("/api/review", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ code }),
  });

  const data = await res.json();

  setReview(data.result);
  setLoading(false);
};

const handleChange = (value: string | undefined) => {
  setCode(value || "");
};
  

  return (
    <div className="grid grid-cols-2 gap-4 h-screen p-6">
  {/* LEFT - Editor */}
  <div>
    <CodeEditor value={code} onChange={handleChange} />

    <button
      onClick={handleReview}
      className="mt-4 bg-blue-500 px-4 py-2 text-white rounded"
    >
      Review Code
    </button>
  </div>

  {/* RIGHT - Output */}
  <div className="bg-gray-900 p-4 rounded overflow-auto">
    <ReactMarkdown >
      {loading ? "Analyzing..." : review}
    </ReactMarkdown>
  </div>
</div>
  );
}