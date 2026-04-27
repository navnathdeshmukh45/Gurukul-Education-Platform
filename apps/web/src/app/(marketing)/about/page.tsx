import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - Gurukul Education Platform',
  description: 'Learn about our mission, vision, and commitment to education.',
};

export default function AboutPage() {
  return (
    <section className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">About Gurukul</h1>
      
      <div className="grid md:grid-cols-2 gap-12 mb-12">
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            To provide accessible, high-quality education that empowers learners to achieve their academic and professional goals through innovative learning tools and expert mentorship.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
          <p className="text-gray-700 leading-relaxed">
            To be the world's most trusted education platform where learners can access quality courses, practice exams, expert guidance, and resources to succeed in their chosen fields.
          </p>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-4">Why Choose Gurukul?</h2>
        <ul className="grid md:grid-cols-2 gap-6 text-gray-700">
          <li className="flex gap-3">
            <span className="text-blue-600 font-bold">✓</span>
            <span>200+ curated courses across multiple domains</span>
          </li>
          <li className="flex gap-3">
            <span className="text-blue-600 font-bold">✓</span>
            <span>Expert faculty with industry experience</span>
          </li>
          <li className="flex gap-3">
            <span className="text-blue-600 font-bold">✓</span>
            <span>Advanced mock test platform with analytics</span>
          </li>
          <li className="flex gap-3">
            <span className="text-blue-600 font-bold">✓</span>
            <span>Comprehensive study materials and resources</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
