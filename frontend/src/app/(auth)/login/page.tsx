'use client';
import { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useAuth } from '../../../contexts/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(email, password);
      toast.success('Welcome back!');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-[45%] flex-col justify-between p-12 bg-yellow-400 border-r-4 border-black relative overflow-hidden">
        <div className="absolute inset-0 halftone opacity-30" />

        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-sm font-black text-yellow-400">
              IET
            </div>
            <span className="text-black font-black text-lg">SummerSchool Hub</span>
          </div>
        </div>

        <div className="relative space-y-6">
          <div className="relative bg-white border-2 border-black rounded-2xl rounded-bl-none p-4 shadow-[4px_4px_0_#000] inline-block">
            <p className="text-black font-bold text-sm">IET On Campus IIT · Summer School 2.0</p>
            <div className="absolute -bottom-3 left-4 w-4 h-4 bg-white border-r-2 border-b-2 border-black rotate-45" />
          </div>

          <h1 className="text-5xl font-black text-black leading-tight">
            Welcome<br />back,<br />hero! 🦸
          </h1>
          <p className="text-black/70 text-lg font-semibold max-w-xs">
            Your sessions are waiting. Let&apos;s pick up where you left off.
          </p>
        </div>

        <p className="relative text-black/40 text-sm font-semibold">29 August 2026 · IIT Campus</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-[#FFFEF0]">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-yellow-400 border-2 border-black flex items-center justify-center text-xs font-black shadow-[2px_2px_0_#000]">
              IET
            </div>
            <span className="text-black font-black">SummerSchool Hub</span>
          </div>

          <div className="mb-8">
            <div className="inline-block bg-blue-400 border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0_#000] mb-3">
              <span className="text-xs font-black text-black uppercase tracking-widest">Sign In</span>
            </div>
            <h2 className="text-3xl font-black text-black">Welcome back</h2>
            <p className="text-gray-500 mt-1 text-sm font-medium">Enter your credentials to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-black text-black mb-1.5 uppercase tracking-wide">Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                className="input-field" placeholder="alice@example.com" />
            </div>
            <div>
              <label className="block text-sm font-black text-black mb-1.5 uppercase tracking-wide">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
                className="input-field" placeholder="••••••••" />
            </div>
            <button type="submit" disabled={isLoading} className="btn-primary mt-2">
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  Signing in...
                </span>
              ) : '⚡ Sign In'}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6 font-medium">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="text-black font-black underline underline-offset-2 hover:text-yellow-600 transition-colors">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
