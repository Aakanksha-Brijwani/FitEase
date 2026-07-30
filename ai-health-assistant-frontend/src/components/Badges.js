import React from 'react';

export default function Badges({ badges }) {
  if (!badges || badges.length === 0) return null;

  return (
    <div className="my-6 p-4 bg-emerald-50 rounded-lg shadow-md max-w-md mx-auto">
      <h2 className="text-2xl font-semibold text-emerald-700 mb-4">🏆 Your Badges</h2>
      <ul className="list-disc list-inside text-emerald-800 space-y-2">
        {badges.map((badge, idx) => (
          <li key={idx} className="text-lg">{badge}</li>
        ))}
      </ul>
    </div>
  );
}
