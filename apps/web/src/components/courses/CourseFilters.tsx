'use client';

import { useState } from 'react';

export default function CourseFilters() {
  const [selected, setSelected] = useState('all');

  const categories = [
    { id: 'all', label: 'All Courses' },
    { id: 'technology', label: 'Technology' },
    { id: 'business', label: 'Business' },
    { id: 'creative', label: 'Creative' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="font-bold text-lg mb-4">Filter Courses</h3>
      <div className="space-y-3">
        {categories.map((cat) => (
          <label key={cat.id} className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="category"
              value={cat.id}
              checked={selected === cat.id}
              onChange={() => setSelected(cat.id)}
              className="w-4 h-4"
            />
            <span>{cat.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
