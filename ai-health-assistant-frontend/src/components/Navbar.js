// src/components/Navbar.js
import React from "react";
import { Link, NavLink } from "react-router-dom";
import { HeartPulseIcon } from "@heroicons/react/24/solid"; // optional logo icon

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <Link to="/" className="flex items-center space-x-2">
        {/* Optional icon (HeartPulse from Heroicons)
        <HeartPulseIcon className="h-7 w-7 text-teal-600" /> */}
        <span className="text-3xl font-extrabold bg-gradient-to-r from-teal-500 to-emerald-500 text-transparent bg-clip-text">
          FitEase
        </span>
      </Link>

      <div className="space-x-6">
        {[
          ["Dashboard", "/dashboard"],
          ["Meal Plan", "/meal-plan"],
          ["Workout", "/workout"],
          ["Calorie Calculator", "/calorie-calculator"],
          ["Progress", "/progress-tracker"],
        ].map(([label, path]) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `text-lg font-medium ${
                isActive
                  ? "text-teal-700 border-b-2 border-teal-600 pb-1"
                  : "text-gray-700 hover:text-teal-600"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
