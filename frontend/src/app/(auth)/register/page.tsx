'use client';
import { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useAuth } from '../../../contexts/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) { toast.error('Password must be at least 8 characters'); return; }
    setIsLoading(true);
    try {
      await register(name, email, password);
      toast.success('Welcome to SummerSchool Hub!');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-[45%] flex-col justify-between p-12 bg-yellow-400 border-r-4 border-black relative overflow-hidden">
        {/* Halftone dots */}
        <div className="absolute inset-0 halftone opacity-30" />

        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-sm font-black text-yellow-400 shadow-[3px_3px_0_rgba(0,0,0,0.3)]">
              IET
            </div>
            <span className="text-black font-black text-lg">SummerSchool Hub</span>
          </div>
        </div>

        <div className="relative space-y-6">
          {/* Speech bubble */}
          <div className="relative bg-white border-2 border-black rounded-2xl rounded-bl-none p-4 shadow-[4px_4px_0_#000] inline-block">
            <p className="text-black font-bold text-sm">IET On Campus IIT · Summer School 2.0</p>
            <div className="absolute -bottom-3 left-4 w-4 h-4 bg-white border-r-2 border-b-2 border-black rotate-45" />
          </div>

          <h1 className="text-5xl font-black text-black leading-tight">
            Start your<br />learning<br />journey!
          </h1>
          <p className="text-black/70 text-lg font-semibold max-w-xs">
            Hands-on workshops. Real projects. Expert speakers.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            {[
              { label: 'Sessions', value: '10+' },
              { label: 'Students', value: '150' },
              { label: 'Speakers', value: '8' },
              { label: 'Hours', value: '20+' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white border-2 border-black rounded-xl p-3 shadow-[3px_3px_0_#000]">
                <div className="text-2xl font-black text-black">{stat.value}</div>
                <div className="text-gray-600 text-xs font-bold uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-black/40 text-sm font-semibold">29 August 2026 · IIT Campus</p>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-[#FFFEF0]">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-yellow-400 border-2 border-black flex items-center justify-center text-xs font-black text-black shadow-[2px_2px_0_#000]">
              IET
            </div>
            <span className="text-black font-black">SummerSchool Hub</span>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <div className="inline-block bg-red-400 border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0_#000] mb-3">
              <span className="text-xs font-black text-black uppercase tracking-widest">New Account</span>
            </div>
            <h2 className="text-3xl font-black text-black">Create your account</h2>
            <p className="text-gray-500 mt-1 text-sm font-medium">Join the Summer School and register for sessions</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-black text-black mb-1.5 uppercase tracking-wide">Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required minLength={2}
                className="input-field" placeholder="Alice Fernando" />
            </div>
            <div>
              <label className="block text-sm font-black text-black mb-1.5 uppercase tracking-wide">Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                className="input-field" placeholder="alice@example.com" />
            </div>
            <div>
              <label className="block text-sm font-black text-black mb-1.5 uppercase tracking-wide">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8}
                className="input-field" placeholder="Minimum 8 characters" />
            </div>
            <button type="submit" disabled={isLoading} className="btn-primary mt-2">
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  Creating account...
                </span>
              ) : '⚡ Create Account'}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6 font-medium">
            Already have an account?{' '}
            <Link href="/login" className="text-black font-black underline underline-offset-2 hover:text-yellow-600 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
