import { Metadata } from 'next';
import CourseGrid from '@/components/courses/CourseGrid';
import CourseFilters from '@/components/courses/CourseFilters';

export const metadata: Metadata = {
  title: 'Courses - Gurukul Education Platform',
  description: 'Browse and enroll in 200+ courses across technology, business, and creative fields.',
};

export default function CoursesPage() {
  return (
    <section className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">All Courses</h1>
      
      <div className="grid lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <CourseFilters />
        </aside>
        <div className="lg:col-span-3">
          <CourseGrid />
        </div>
      </div>
    </section>
  );
}
