// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import MealPlan from './components/MealPlan';
import Workout from './components/Workout';
import CalorieCalculator from './components/CalorieCalculator';
import ProgressTracker from './components/ProgressTracker';
import { ThemeProvider } from './context/ThemeContext';
import './App.css';



function App() {
  return (
    <Router>
      <div className="App min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/meal-plan" element={<MealPlan />} />
            <Route path="/workout" element={<Workout />} />
            <Route path="/calorie-calculator" element={<CalorieCalculator />} />
            <Route path="/progress-tracker" element={<ProgressTracker />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
