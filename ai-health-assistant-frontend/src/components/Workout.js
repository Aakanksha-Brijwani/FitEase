import React, { useState } from 'react';

const workouts = {
  Beginner: ['10 min walk', '15 squats', '10 push-ups'],
  Intermediate: ['20 min jog', '30 squats', '20 push-ups', '10 burpees'],
  Advanced: ['40 min run', '50 squats', '40 push-ups', '20 burpees', '15 pull-ups'],
};

export default function Workout() {
  const [level, setLevel] = useState('Beginner');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <h2 className="text-4xl font-bold mb-6 text-teal-800">Select Workout Level</h2>
      <div className="flex space-x-6 mb-10">
        {Object.keys(workouts).map((lvl) => (
          <button
            key={lvl}
            onClick={() => setLevel(lvl)}
            className={`px-6 py-3 rounded-lg font-semibold transition-shadow duration-300 border-2 ${
              level === lvl
                ? 'bg-teal-600 text-white border-teal-600 shadow-lg'
                : 'bg-white text-teal-700 border-teal-400 hover:bg-teal-100'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-xl w-full">
        <h3 className="text-2xl font-semibold mb-4 text-teal-800">{level} Workout</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-700 text-lg">
          {workouts[level].map((exercise, i) => (
            <li key={i}>{exercise}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
