'use client';

export default function FeaturesSection() {
  const features = [
    { title: '200+ Courses', description: 'Learn from top instructors', icon: '📚' },
    { title: 'Expert Faculty', description: '15+ years of industry experience', icon: '👨‍🏫' },
    { title: 'Mock Exams', description: 'Advanced test platform with analytics', icon: '📊' },
    { title: 'Study Materials', description: 'PDF notes and video resources', icon: '📖' },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">Why Choose Gurukul?</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Trusted by 12,000+ students worldwide</p>
        <div className="grid md:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-xl text-center shadow-lg hover:shadow-xl border border-gray-100 transition transform hover:-translate-y-2">
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
