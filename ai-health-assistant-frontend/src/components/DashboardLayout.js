import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Dashboard from './Dashboard';
import MealPlan from './MealPlan';
import Workout from './Workout';
import CalorieCalculator from './CalorieCalculator';
import ProgressTracker from './ProgressTracker';

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="p-6">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/meal-plan" element={<MealPlan />} />
          <Route path="/workout" element={<Workout />} />
          <Route path="/calorie-calculator" element={<CalorieCalculator />} />
          <Route path="/progress-tracker" element={<ProgressTracker />} />
        </Routes>
      </main>
    </div>
  );
};

export default DashboardLayout;
