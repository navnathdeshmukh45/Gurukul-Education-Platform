import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blogs - Gurukul',
  description: 'Read latest articles on education, exam tips, and career advice.',
};

export default function BlogsPage() {
  const blogs = [
    { id: 1, title: '5 Ways to Maximize Your Study Time', author: 'Dr. Anjali', date: '2026-04-20' },
    { id: 2, title: 'Top Skills Employers Want in 2026', author: 'Mr. Karan', date: '2026-04-15' },
    { id: 3, title: 'Why Mock Tests Make the Difference', author: 'Ms. Neha', date: '2026-04-10' },
  ];

  return (
    <section className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Gurukul Blog</h1>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <article key={blog.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-xl font-bold mb-3">{blog.title}</h3>
            <p className="text-gray-600 mb-4">
              Discover insights and tips to help you succeed in your learning journey.
            </p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>by {blog.author}</span>
              <span>{blog.date}</span>
            </div>
            <button className="mt-4 text-blue-600 font-bold hover:text-blue-800">Read More →</button>
          </article>
        ))}
      </div>
    </section>
  );
}
