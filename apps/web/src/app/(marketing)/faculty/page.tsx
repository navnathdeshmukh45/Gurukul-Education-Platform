import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Faculty - Gurukul',
  description: 'Meet our experienced educators and industry experts.',
};

export default function FacultyPage() {
  const faculty = [
    {
      name: 'Dr. Anjali Rao',
      role: 'Head of Curriculum',
      bio: '15+ years in education strategy and curriculum design.',
    },
    {
      name: 'Mr. Karan Patel',
      role: 'Technology Instructor',
      bio: 'Expert in full-stack development and cloud computing.',
    },
    {
      name: 'Ms. Neha Gupta',
      role: 'Creative Director',
      bio: 'Specializes in design thinking and creative mentorship.',
    },
  ];

  return (
    <section className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Meet Our Faculty</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        {faculty.map((member, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow-md p-6 border border-gray-200 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4"></div>
            <h3 className="text-xl font-bold">{member.name}</h3>
            <p className="text-blue-600 font-medium mb-3">{member.role}</p>
            <p className="text-gray-600">{member.bio}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
