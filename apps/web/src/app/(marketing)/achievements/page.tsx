import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Achievements - Gurukul',
  description: 'Success stories from our students.',
};

export default function AchievementsPage() {
  const achievements = [
    {
      name: 'Priya Sharma',
      achievement: 'Secured 95% in Board Exams',
      story: 'With Gurukul\'s structured courses and mock tests, I improved my scores significantly.',
    },
    {
      name: 'Rohan Mehta',
      achievement: 'Got Selected for Google Internship',
      story: 'The full-stack development course helped me build a strong portfolio.',
    },
    {
      name: 'Ananya Patel',
      achievement: 'Started Her Own Digital Marketing Agency',
      story: 'The digital marketing course gave me the skills and confidence to start my business.',
    },
  ];

  return (
    <section className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Student Success Stories</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        {achievements.map((item, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-xl font-bold mb-2">{item.name}</h3>
            <p className="text-blue-600 font-bold mb-3">{item.achievement}</p>
            <p className="text-gray-600">{item.story}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
