import React, { useState, useEffect } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const generateUserId = () => {
  return "user_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
};

const ProgressTracker = () => {
  const [userId, setUserId] = useState("");
  const [formData, setFormData] = useState({
    weight: "",
    caloriesConsumed: "",
    caloriesBurned: "",
    steps: "",
    notes: "",
    date: "",
  });
  const [progressData, setProgressData] = useState([]);

  useEffect(() => {
    let storedUserId = localStorage.getItem("userId");
    if (!storedUserId) {
      storedUserId = generateUserId();
      localStorage.setItem("userId", storedUserId);
    }
    setUserId(storedUserId);
  }, []);

  useEffect(() => {
    if (!userId) return;
    const fetchProgress = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/progress/${userId}`
        );
        setProgressData(response.data);
      } catch (error) {
        console.error("Error fetching progress:", error);
        alert("Error fetching progress. Please try again later.");
      }
    };
    fetchProgress();
  }, [userId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userId) {
      alert("User ID not found. Please login first.");
      return;
    }

    const payload = {
      ...formData,
      userId,
      weight: Number(formData.weight),
      caloriesConsumed: Number(formData.caloriesConsumed),
      caloriesBurned: Number(formData.caloriesBurned),
      steps: Number(formData.steps),
      date: formData.date || new Date().toISOString().split("T")[0],
    };

    try {
      const response = await axios.post(
        "http://localhost:5000/api/progress",
        payload
      );

      if (response.status === 201) {
        alert("Progress saved!");
        const progressResponse = await axios.get(
          `http://localhost:5000/api/progress/${userId}`
        );
        setProgressData(progressResponse.data);
        setFormData({
          weight: "",
          caloriesConsumed: "",
          caloriesBurned: "",
          steps: "",
          notes: "",
          date: "",
        });
      } else {
        alert("Failed to save progress. Please try again.");
      }
    } catch (error) {
      if (error.response) {
        alert(
          `Server error: ${error.response.data.message || "Unknown error"}`
        );
      } else if (error.request) {
        alert("No response from server. Is backend running?");
      } else {
        alert("Error sending request. Check console.");
      }
      console.error("Submit error:", error);
    }
  };

  // PDF Download handler
  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Fitness Progress Report", 14, 20);

    const tableColumn = [
      "Date",
      "Weight (kg)",
      "Calories Consumed",
      "Calories Burned",
      "Steps",
      "Notes",
    ];
    const tableRows = [];

    progressData.forEach((entry) => {
      const row = [
        entry.date ? new Date(entry.date).toLocaleDateString() : "No Date",
        entry.weight,
        entry.caloriesConsumed,
        entry.caloriesBurned,
        entry.steps,
        entry.notes || "",
      ];
      tableRows.push(row);
    });

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 30,
    });

    doc.save("progress_report.pdf");
  };

  return (
    <div className="min-h-screen bg-teal-50 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-3xl font-bold mb-6 text-teal-700 text-center">
          Track Your Progress
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5 mb-6">
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
          <input
            type="number"
            name="weight"
            placeholder="Weight (kg)"
            value={formData.weight}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
          <input
            type="number"
            name="caloriesConsumed"
            placeholder="Calories Consumed"
            value={formData.caloriesConsumed}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
          <input
            type="number"
            name="caloriesBurned"
            placeholder="Calories Burned"
            value={formData.caloriesBurned}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
          <input
            type="number"
            name="steps"
            placeholder="Steps"
            value={formData.steps}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
          <textarea
            name="notes"
            placeholder="Notes"
            value={formData.notes}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
            rows={3}
          />
          <button
            type="submit"
            className="w-full bg-teal-600 hover:bg-teal-700 transition text-white font-semibold py-3 rounded-md shadow"
          >
            Save Progress
          </button>
        </form>

        <button
          onClick={handleDownloadPDF}
          className="mb-6 w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-3 rounded-md shadow"
        >
          Download Progress as PDF
        </button>

        <h3 className="text-2xl font-semibold mb-4 text-teal-700">
          Your Progress
        </h3>
        {progressData.length > 0 ? (
          <div className="space-y-6 max-h-[400px] overflow-y-auto">
            {progressData.map((entry, index) => (
              <div
                key={index}
                className="border border-teal-200 rounded-md p-4 shadow-sm bg-teal-50"
              >
                <h4 className="text-lg font-semibold text-teal-800 mb-2">
                  Date:{" "}
                  {entry.date
                    ? new Date(entry.date).toLocaleDateString()
                    : "No date"}
                </h4>
                <p>Weight: {entry.weight} kg</p>
                <p>Calories Consumed: {entry.caloriesConsumed}</p>
                <p>Calories Burned: {entry.caloriesBurned}</p>
                <p>Steps: {entry.steps}</p>
                <p>Notes: {entry.notes}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center">
            No progress data available
          </p>
        )}
      </div>
    </div>
  );
};

export default ProgressTracker;
