import React, { useState } from "react";

const mealSuggestions = {
  Keto: {
    breakfast: [
      { name: "Scrambled eggs with avocado", calories: 350 },
      { name: "Bacon and cheese omelette", calories: 400 },
      { name: "Keto smoothie with coconut milk", calories: 300 },
    ],
    lunch: [
      { name: "Grilled chicken with steamed broccoli", calories: 600 },
      { name: "Cauliflower rice bowl with beef", calories: 550 },
      { name: "Salmon salad with olive oil", calories: 650 },
    ],
    dinner: [
      { name: "Zucchini noodles with pesto and chicken", calories: 600 },
      { name: "Grilled steak with asparagus", calories: 700 },
      { name: "Baked cod with butter and spinach", calories: 650 },
    ],
  },
  Vegetarian: {
    breakfast: [
      { name: "Oatmeal with berries and almonds", calories: 300 },
      { name: "Greek yogurt with honey and walnuts", calories: 350 },
      { name: "Avocado toast with tomato", calories: 400 },
    ],
    lunch: [
      { name: "Quinoa salad with chickpeas", calories: 550 },
      { name: "Vegetable stir fry with tofu", calories: 600 },
      { name: "Grilled vegetable sandwich", calories: 500 },
    ],
    dinner: [
      { name: "Lentil curry with rice", calories: 650 },
      { name: "Vegetable pasta with tomato sauce", calories: 600 },
      { name: "Stuffed bell peppers with quinoa", calories: 550 },
    ],
  },
  Balanced: {
    breakfast: [
      { name: "Oatmeal with berries", calories: 300 },
      { name: "Greek yogurt with honey and nuts", calories: 350 },
      { name: "Avocado toast with egg", calories: 400 },
    ],
    lunch: [
      { name: "Grilled chicken salad", calories: 500 },
      { name: "Quinoa bowl with veggies", calories: 550 },
      { name: "Turkey sandwich with salad", calories: 600 },
    ],
    dinner: [
      { name: "Baked salmon with vegetables", calories: 600 },
      { name: "Stir-fried tofu with rice", calories: 550 },
      { name: "Beef stew with potatoes", calories: 650 },
    ],
  },
};

export default function MealPlan() {
  const [calories, setCalories] = useState("");
  const [diet, setDiet] = useState("Balanced");
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState("");

  const selectMeal = (mealList, target) => {
    return (
      mealList.find(
        (meal) => meal.calories >= target - 100 && meal.calories <= target + 100
      ) || mealList[0]
    );
  };

  const generatePlan = () => {
    const calNum = Number(calories);
    if (isNaN(calNum) || calNum < 900 || calNum > 4000) {
      setError("Please enter a calorie value between 900 and 4000.");
      setPlan(null);
      return;
    }
    setError("");

    // Calorie splits: 30% breakfast, 35% lunch, 35% dinner
    const breakfastCalories = Math.round(calNum * 0.3);
    const lunchCalories = Math.round(calNum * 0.35);
    const dinnerCalories = Math.round(calNum * 0.35);

    const mealsForDiet = mealSuggestions[diet];

    const breakfast = selectMeal(mealsForDiet.breakfast, breakfastCalories);
    const lunch = selectMeal(mealsForDiet.lunch, lunchCalories);
    const dinner = selectMeal(mealsForDiet.dinner, dinnerCalories);

    setPlan({ breakfast, lunch, dinner });
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Generate Meal Plan by Calories
      </h2>

      <div className="mb-4">
        <label className="block mb-2 font-semibold text-gray-700">
          Select Diet Preference:
        </label>
        <select
          value={diet}
          onChange={(e) => setDiet(e.target.value)}
          className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
        >
          <option value="Balanced">Balanced</option>
          <option value="Keto">Keto</option>
          <option value="Vegetarian">Vegetarian</option>
        </select>
      </div>

      <div className="mb-6">
        <label className="block mb-2 font-semibold text-gray-700">
          Enter your daily calorie target:
        </label>
        <input
          type="number"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
          placeholder="e.g. 2000"
          className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      </div>

      {error && <p className="text-red-600 font-semibold mb-4">{error}</p>}

      <button
        onClick={generatePlan}
        className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-md transition"
      >
        Generate Plan
      </button>

      {plan && (
        <div className="mt-8 space-y-6">
          <div>
            <h3 className="text-2xl font-semibold text-teal-700 mb-2">
              Breakfast
            </h3>
            <p className="text-gray-700">
              {plan.breakfast.name} (~{plan.breakfast.calories} cal)
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-teal-700 mb-2">Lunch</h3>
            <p className="text-gray-700">
              {plan.lunch.name} (~{plan.lunch.calories} cal)
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-teal-700 mb-2">
              Dinner
            </h3>
            <p className="text-gray-700">
              {plan.dinner.name} (~{plan.dinner.calories} cal)
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
