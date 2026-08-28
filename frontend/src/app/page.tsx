'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../contexts/AuthContext';

export default function HomePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user) router.push('/sessions');
  }, [user, isLoading, router]);

  if (isLoading) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16 text-center">

      {/* Badge */}
      <div className="inline-flex items-center gap-2 bg-yellow-400 border-2 border-black text-black text-xs font-black px-4 py-2 rounded-full mb-6 shadow-[3px_3px_0_#000] uppercase tracking-wide">
        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse border border-black" />
        IET On Campus IIT · Summer School 2.0 · 29 Aug 2026
      </div>

      {/* Logo */}
      <div className="w-20 h-20 rounded-2xl bg-yellow-400 border-4 border-black flex items-center justify-center text-2xl font-black text-black shadow-[6px_6px_0_#000] mb-6">
        IET
      </div>

      {/* Headline */}
      <h1 className="text-5xl sm:text-6xl font-black text-black mb-3 leading-tight max-w-2xl tracking-tight">
        Your Summer School<br />
        <span className="gradient-text">starts here.</span>
      </h1>
      <p className="text-gray-600 text-lg max-w-md mb-10 font-medium leading-relaxed">
        Browse hands-on workshop sessions, register for the ones that interest you, and build real-world skills.
      </p>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs sm:max-w-none sm:w-auto">
        <Link
          href="/register"
          className="px-8 py-3 bg-yellow-400 hover:bg-yellow-300 text-black rounded-xl font-black text-sm transition-all duration-150 border-2 border-black shadow-[4px_4px_0_#000] hover:shadow-[6px_6px_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:shadow-[1px_1px_0_#000] active:translate-x-1 active:translate-y-1"
        >
          Get Started ⚡
        </Link>
        <Link
          href="/login"
          className="px-8 py-3 bg-white hover:bg-gray-50 text-black border-2 border-black rounded-xl font-black text-sm transition-all duration-150 shadow-[4px_4px_0_#000] hover:shadow-[6px_6px_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5"
        >
          Sign In
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-0 mt-14 w-full max-w-sm border-2 border-black rounded-2xl overflow-hidden shadow-[4px_4px_0_#000]">
        {[
          { value: '10+', label: 'Sessions' },
          { value: '150', label: 'Seats' },
          { value: '8', label: 'Speakers' },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className={`bg-white py-5 px-4 ${i < 2 ? 'border-r-2 border-black' : ''}`}
          >
            <div className="text-2xl font-black text-black">{stat.value}</div>
            <div className="text-gray-500 text-xs font-semibold mt-0.5 uppercase tracking-wide">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
