import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - Gurukul Education Platform',
  description: 'Learn about our mission, vision, and commitment to education.',
};

export default function AboutPage() {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">About Gurukul</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">Transforming education through innovation, expertise, and commitment</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl border border-primary border-opacity-20 p-10">
          <h2 className="text-2xl font-bold mb-4 text-primary">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            To provide accessible, high-quality education that empowers learners to achieve their academic and professional goals through innovative learning tools and expert mentorship.
          </p>
        </div>
        <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl border border-secondary border-opacity-20 p-10">
          <h2 className="text-2xl font-bold mb-4 text-secondary">Our Vision</h2>
          <p className="text-gray-700 leading-relaxed">
            To be the world's most trusted education platform where learners can access quality courses, practice exams, expert guidance, and resources to succeed in their chosen fields.
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-8 md:p-12 text-white">
        <h2 className="text-3xl font-bold mb-8">Why Choose Gurukul?</h2>
        <ul className="grid md:grid-cols-2 gap-8">
          <li className="flex gap-4 items-start">
            <span className="text-3xl">✓</span>
            <div>
              <span className="font-bold block mb-2">200+ Curated Courses</span>
              <span className="text-indigo-100">Across multiple domains and skill levels</span>
            </div>
          </li>
          <li className="flex gap-4 items-start">
            <span className="text-3xl">✓</span>
            <div>
              <span className="font-bold block mb-2">Expert Faculty</span>
              <span className="text-indigo-100">15+ years of industry experience</span>
            </div>
          </li>
          <li className="flex gap-4 items-start">
            <span className="text-3xl">✓</span>
            <div>
              <span className="font-bold block mb-2">Advanced Test Platform</span>
              <span className="text-indigo-100">Real-time analytics and performance tracking</span>
            </div>
          </li>
          <li className="flex gap-4 items-start">
            <span className="text-3xl">✓</span>
            <div>
              <span className="font-bold block mb-2">Comprehensive Materials</span>
              <span className="text-indigo-100">Study notes, PDFs, and video resources</span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
