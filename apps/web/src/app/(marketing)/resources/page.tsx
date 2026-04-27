import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resources - Gurukul',
  description: 'Free study notes, PDFs, and learning materials.',
};

export default function ResourcesPage() {
  return (
    <section className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Free Resources</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-2xl font-bold mb-4">Study Notes</h3>
          <p className="text-gray-600 mb-6">Comprehensive revision notes for all courses and topics.</p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Download Notes
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-2xl font-bold mb-4">PDF Library</h3>
          <p className="text-gray-600 mb-6">Downloadable guides and reference materials.</p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Browse PDFs
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-2xl font-bold mb-4">Video Tutorials</h3>
          <p className="text-gray-600 mb-6">Short lessons and tutorials to supplement your learning.</p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Watch Videos
          </button>
        </div>
      </div>
    </section>
  );
}
