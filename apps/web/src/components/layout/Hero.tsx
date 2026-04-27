'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-32">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold mb-6">Learn Smarter, Achieve Faster</h1>
        <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
          Empower yourself with 200+ courses, expert mentorship, mock exams, and comprehensive learning resources.
        </p>
        <div className="flex gap-6 justify-center flex-wrap">
          <Link
            href="/courses"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition"
          >
            Browse Courses
          </Link>
          <Link
            href="/contact"
            className="border-2 border-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
