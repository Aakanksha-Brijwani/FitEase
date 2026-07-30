import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-teal-200">
      <div className="bg-white p-10 rounded-xl shadow-xl text-center max-w-xl">
        <h1 className="text-4xl font-bold text-teal-800 mb-4">
          Welcome to FitEase
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Get meal plans, track your fitness, and stay healthy with
        personalized recommendations.
        </p>
        <Link
          to="/dashboard"
          className="bg-teal-600 text-white px-6 py-3 rounded-full shadow-md hover:bg-teal-700 transition"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;
