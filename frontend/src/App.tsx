import './App.css'
import React, { useState } from "react";

function App() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [caption, setCaption] = useState<string | null>(null);

  const analyzeImage = async () => {
    if (!imageFile) return;

    setLoading(true);
    setCaption(null);
    try {
      const formData = new FormData();
      formData.append("file", imageFile);

      const response = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to analyze image");
      }

      setCaption(result.caption);
    } catch (err: any) {
      console.error("Error analyzing image:", err);
      setCaption((err.message || "Unable to analyze image"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1>IMAGE CAPTION GENERATOR</h1>
      <div className="card">
        <div className="flex flex-col gap-4">
          {/* File input */}
          <input
            type="file"
            accept="image/*"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              if (e.target.files && e.target.files.length > 0) {
                const file = e.target.files[0];
                setImageFile(file);
              } else {
                setImageFile(null);
              }
            }}
            className="p-4 rounded-xl bg-gray-900 border border-gray-600 text-gray-100"
          />
          {/* Analyze button */}
          <button
            onClick={analyzeImage}
            disabled={loading || !imageFile}
            className="py-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl text-white hover:scale-105 transition transform disabled:opacity-50"
          >
            {loading ? "Analyzing..." : "Analyze Image"}
          </button>
        </div>

        {/* Show caption result */}
        {caption && (
          <p className="mt-4 text-lg text-gray-200">
            <strong>Caption:</strong> {caption}
          </p>
        )}
      </div>
    </>
  )
}

export default App