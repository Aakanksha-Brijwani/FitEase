// src/components/BenefitsSection.js
import React from 'react';

export default function BenefitsSection() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-10 max-w-3xl mx-auto mt-12">
      <h2 className="text-3xl font-semibold text-teal-700 dark:text-teal-300 mb-8 text-center">
        Why Healthy Eating & Lifestyle Matter
      </h2>
      <ul className="space-y-6 text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
        <li> <strong>Improved Energy Levels:</strong> Balanced meals keep your energy steady all day.</li>
        <li> <strong>Stronger Immunity:</strong> Nutrient-rich foods support your immune system.</li>
        <li> <strong>Better Mental Health:</strong> Nutrition positively impacts mood and cognition.</li>
        <li> <strong>Heart Health:</strong> Healthy eating reduces risks of cardiovascular diseases.</li>
        <li> <strong>Weight Management:</strong> Balanced diet plus exercise helps maintain a healthy weight.</li>
        <li> <strong>Better Sleep Quality:</strong> Nutrition supports hormones that regulate sleep.</li>
        <li> <strong>Stronger Bones & Muscles:</strong> Calcium and protein build muscle and bone strength.</li>
        <li> <strong>Improved Mood & Confidence:</strong> Healthy habits boost wellbeing and self-esteem.</li>
      </ul>
    </div>
  );
}
