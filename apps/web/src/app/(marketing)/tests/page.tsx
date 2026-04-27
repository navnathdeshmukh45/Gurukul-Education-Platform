import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Test Series - Gurukul',
  description: 'Mock exams, practice tests, and result analytics.',
};

export default function TestSeriesPage() {
  return (
    <section className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Test Series & Mock Exams</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-2xl font-bold mb-4">Mock Exams</h3>
          <p className="text-gray-600 mb-6">Take timed practice tests with real exam conditions and difficulty levels.</p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Start Exam
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-2xl font-bold mb-4">Instant Results</h3>
          <p className="text-gray-600 mb-6">Get immediate scores, topic analysis, and detailed explanations for each question.</p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            View Results
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-2xl font-bold mb-4">Performance Analytics</h3>
          <p className="text-gray-600 mb-6">Track your progress, identify weak areas, and improve with targeted practice.</p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            View Analytics
          </button>
        </div>
      </div>
    </section>
  );
}
