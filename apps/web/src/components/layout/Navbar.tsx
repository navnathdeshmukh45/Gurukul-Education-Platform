'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
          Gurukul
        </Link>

        <nav className="hidden md:flex gap-8">
          <Link href="/" className="text-gray-700 hover:text-primary font-medium transition">Home</Link>
          <Link href="/about" className="text-gray-700 hover:text-primary font-medium transition">About</Link>
          <Link href="/courses" className="text-gray-700 hover:text-primary font-medium transition">Courses</Link>
          <Link href="/dashboard" className="text-gray-700 hover:text-primary font-medium transition">Dashboard</Link>
          <Link href="/contact" className="text-gray-700 hover:text-primary font-medium transition">Contact</Link>
        </nav>

        <button
          className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <nav className="md:hidden bg-gray-50 p-4 flex flex-col gap-4 border-t border-gray-200">
          <Link href="/" className="text-gray-700 hover:text-primary hover:font-medium transition">Home</Link>
          <Link href="/about" className="text-gray-700 hover:text-primary hover:font-medium transition">About</Link>
          <Link href="/courses" className="text-gray-700 hover:text-primary hover:font-medium transition">Courses</Link>
          <Link href="/dashboard" className="text-gray-700 hover:text-primary hover:font-medium transition">Dashboard</Link>
          <Link href="/contact" className="text-gray-700 hover:text-primary hover:font-medium transition">Contact</Link>
        </nav>
      )}
    </header>
  );
}
