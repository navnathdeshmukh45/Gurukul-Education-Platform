'use client';

const courses = [
  { id: 1, title: 'Full Stack Web Development', category: 'technology', level: 'Beginner', duration: '24 weeks' },
  { id: 2, title: 'Digital Marketing Mastery', category: 'business', level: 'Intermediate', duration: '12 weeks' },
  { id: 3, title: 'Graphic Design Essentials', category: 'creative', level: 'Beginner', duration: '10 weeks' },
  { id: 4, title: 'Data Science & AI', category: 'technology', level: 'Advanced', duration: '16 weeks' },
];

export default function CourseGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {courses.map((course) => (
        <div key={course.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-xl font-bold mb-3">{course.title}</h3>
          <p className="text-gray-600 mb-4">Learn and master this field with comprehensive curriculum.</p>
          <div className="flex gap-4 text-sm text-gray-500 mb-4">
            <span>{course.level}</span>
            <span>{course.duration}</span>
          </div>
          <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
            View Details
          </button>
        </div>
      ))}
    </div>
  );
}
