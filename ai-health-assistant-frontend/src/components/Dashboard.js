import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function Dashboard() {
  const insightsRef = useRef();

  const weeklySummary = {
    proteinGrams: 620,
    carbsGrams: 1500,
    fatGrams: 450,
    calories: 13000,
    waterLiters: 11,
    workoutMinutes: 120,
    hydrationGoalLiters: 14,
  };

  const insights = generateHealthInsights(weeklySummary);

  const exportToPDF = () => {
    const input = insightsRef.current;
    if (!input) return;

    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('Weekly_Health_Insights.pdf');
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 p-8 flex flex-col items-center max-w-5xl mx-auto transition-all duration-300">
      <h1 className="text-4xl font-bold text-teal-700 dark:text-teal-300 mb-6">
        FitEase Dashboard
      </h1>

      <p className="max-w-xl text-center text-lg text-gray-600 dark:text-gray-300 mb-10">
        Welcome back! Here's your weekly summary to help you stay on track with your health and fitness goals.
      </p>

      {/* Dashboard Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-10">
        <DashboardCard to="/meal-plan" text="🥗 Meal Plans" color="teal" />
        <DashboardCard to="/workout" text="🏋️ Workouts" color="emerald" />
        <DashboardCard to="/calorie-calculator" text="🔢 Calorie Calculator" color="teal" />
        <DashboardCard to="/progress-tracker" text="📊 Progress Tracker" color="emerald" />
      </div>

      {/* Weekly Health Insights */}
      <div ref={insightsRef} className="w-full max-w-3xl bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold text-teal-700 dark:text-teal-300 mb-4">
          🧠 Weekly Health Insights
        </h2>
        <ul className="space-y-3 list-disc list-inside text-gray-700 dark:text-gray-300">
          {insights.map((insight, index) => (
            <li key={index} className="text-base leading-relaxed">
              {insight}
            </li>
          ))}
        </ul>
      </div>

      
    </div>
  );
}

// Card Component
function DashboardCard({ to, text, color }) {
  const borderColor = color === 'teal' ? 'border-teal-500' : 'border-emerald-500';
  const textColor = color === 'teal' ? 'text-teal-700 dark:text-teal-300' : 'text-emerald-700 dark:text-emerald-300';

  return (
    <Link
      to={to}
      className={`border-2 ${borderColor} ${textColor} font-semibold p-6 rounded-xl text-center text-xl hover:scale-105 transition-transform duration-300 shadow-sm bg-white dark:bg-gray-800`}
    >
      {text}
    </Link>
  );
}

// Insight Generator Function
function generateHealthInsights(summary) {
  const insights = [];

  // Protein
  if (summary.proteinGrams > 560) {
    const percent = (((summary.proteinGrams - 560) / 560) * 100).toFixed(0);
    insights.push(` Your protein intake exceeded the recommended level by ${percent}%. This helps boost muscle growth and recovery. Keep it up!`);
  } else if (summary.proteinGrams < 400) {
    insights.push(" Protein intake is below optimal levels. Include more protein-rich foods like eggs, lentils, chicken, or paneer in your meals.");
  } else {
    insights.push(" Great job! Your protein intake is well within the healthy range.");
  }

  // Water
  if (summary.waterLiters < summary.hydrationGoalLiters) {
    const deficit = (summary.hydrationGoalLiters - summary.waterLiters).toFixed(1);
    insights.push(` You're ${deficit}L short of your hydration goal. Staying hydrated is essential for energy and digestion.`);
  } else {
    insights.push(" Excellent hydration levels! You're consistently hitting your water intake goals.");
  }

  // Workout
  if (summary.workoutMinutes >= 150) {
    insights.push(" You’ve completed 150+ minutes of physical activity this week! That’s amazing and matches the WHO’s fitness recommendation.");
  } else {
    const remaining = 150 - summary.workoutMinutes;
    insights.push(` You're ${remaining} minutes short of the 150-minute exercise goal. Try to add a few more active sessions to your week.`);
  }

  return insights;
}
