import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Student Dashboard - Gurukul',
  description: 'Manage your courses, track progress, and view results.',
};

export default function DashboardPage() {
  return (
    <section className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">My Dashboard</h1>
      <p className="text-gray-700">Welcome to your learning dashboard.</p>
    </section>
  );
}
