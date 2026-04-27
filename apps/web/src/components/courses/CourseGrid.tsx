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
        <div key={course.id} className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition transform hover:-translate-y-2">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-xl font-bold text-gray-900 flex-1">{course.title}</h3>
            <span className="bg-primary bg-opacity-10 text-primary text-xs font-bold px-3 py-1 rounded-full">{course.level}</span>
          </div>
          <p className="text-gray-600 mb-4 leading-relaxed">Learn and master this field with comprehensive curriculum.</p>
          <div className="flex gap-4 text-sm text-gray-500 mb-6 pb-4 border-b border-gray-100">
            <span className="flex items-center gap-1">⏱️ {course.duration}</span>
          </div>
          <button className="w-full bg-gradient-to-r from-primary to-primary-dark text-white py-2.5 rounded-lg hover:shadow-lg transition font-semibold">
            View Details
          </button>
        </div>
      ))}
    </div>
  );
}
