'use client';

export default function FeaturesSection() {
  const features = [
    { title: '200+ Courses', description: 'Learn from top instructors' },
    { title: 'Expert Faculty', description: '15+ years of industry experience' },
    { title: 'Mock Exams', description: 'Advanced test platform with analytics' },
    { title: 'Study Materials', description: 'PDF notes and video resources' },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Why Choose Gurukul?</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-lg text-center shadow-md">
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
