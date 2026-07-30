import React, { useState } from 'react';

export default function CalorieCalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('male');
  const [activity, setActivity] = useState('sedentary');
  const [calories, setCalories] = useState(null);

  function calculateCalories() {
    if (!weight || !height || !age) {
      alert('Please fill in all fields');
      return;
    }

    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age);

    let bmr;
    if (gender === 'male') {
      bmr = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * a - 161;
    }

    const activityFactor = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9,
    };

    const totalCalories = Math.round(bmr * activityFactor[activity]);
    setCalories(totalCalories);
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg p-10 border-2 border-teal-400">
        <h2 className="text-4xl font-extrabold text-teal-700 mb-10 text-center tracking-wide">
          Calorie Calculator
        </h2>

        <div className="space-y-7">
          <div>
            <label className="block mb-2 font-semibold text-teal-700 text-lg">
              Weight (kg)
            </label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="70"
              className="w-full px-5 py-3 border border-teal-300 rounded-lg text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-teal-700 text-lg">
              Height (cm)
            </label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="175"
              className="w-full px-5 py-3 border border-teal-300 rounded-lg text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-teal-700 text-lg">
              Age
            </label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="30"
              className="w-full px-5 py-3 border border-teal-300 rounded-lg text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-teal-700 text-lg">
              Gender
            </label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full px-5 py-3 border border-teal-300 rounded-lg text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="male" className="text-teal-900">
                Male
              </option>
              <option value="female" className="text-teal-900">
                Female
              </option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-semibold text-teal-700 text-lg">
              Activity Level
            </label>
            <select
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              className="w-full px-5 py-3 border border-teal-300 rounded-lg text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="sedentary" className="text-teal-900">
                Sedentary (little or no exercise)
              </option>
              <option value="light" className="text-teal-900">
                Lightly active (1-3 days/week)
              </option>
              <option value="moderate" className="text-teal-900">
                Moderately active (3-5 days/week)
              </option>
              <option value="active" className="text-teal-900">
                Active (6-7 days/week)
              </option>
              <option value="veryActive" className="text-teal-900">
                Very active (hard exercise & physical job)
              </option>
            </select>
          </div>

          <button
            onClick={calculateCalories}
            className="w-full py-4 bg-teal-600 hover:bg-teal-700 rounded-xl font-bold text-white text-xl shadow-md transition duration-300"
          >
            Calculate
          </button>

          {calories !== null && (
            <p className="mt-8 text-center text-2xl font-extrabold text-teal-700">
              Estimated daily calories: <span className="text-black">{calories} kcal</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
