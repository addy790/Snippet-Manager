"use client";

import { useState } from "react";

interface Snippet {
  id: number;
  title: string;
  code: string;
  language: string;
}

interface Props {
  snippets: Snippet[];
  showDelete?: boolean;
}

export default function SnippetList({ snippets, showDelete = false }: Props) {
  const [searchTerm, setSearchTerm] = useState("");

  async function handleCopy(code: string) {
    await navigator.clipboard.writeText(code);
    alert("Copied!");
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Delete this snippet?")) return;
   await fetch(`/api/snippets?id=${id}`, { method: "DELETE" });
    window.location.reload();
  }

  const filteredSnippets = snippets.filter((snippet) =>
    snippet.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    snippet.language.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search snippets..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {filteredSnippets.length === 0 && (
        <p className="text-center text-gray-500 py-8">No snippets found. Add one above!</p>
      )}
      <div className="space-y-4">
        {filteredSnippets.map((snippet) => (
          <div key={snippet.id} className="border rounded-lg p-4 bg-white shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-lg">{snippet.title}</h3>
              <div className="flex gap-2">
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">{snippet.language}</span>
                <button
                  onClick={() => handleCopy(snippet.code)}
                  className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200"
                >
                  Copy
                </button>
                {showDelete && (
                  <button
                    onClick={() => handleDelete(snippet.id)}
                    className="text-red-500 text-xs hover:text-red-700"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
            <pre className="bg-gray-900 text-gray-100 p-3 rounded overflow-x-auto text-sm">
              {snippet.code}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
}