'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  if (!user) return null;

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      className={`text-sm font-bold px-3 py-1.5 rounded-lg border-2 transition-all duration-150 ${
        pathname === href
          ? 'bg-yellow-400 border-black text-black shadow-[2px_2px_0_#000]'
          : 'bg-transparent border-transparent text-gray-700 hover:bg-yellow-100 hover:border-black'
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/sessions" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-yellow-400 border-2 border-black flex items-center justify-center text-xs font-black text-black shadow-[2px_2px_0_#000]">
              IET
            </div>
            <span className="text-black font-black text-sm hidden sm:block tracking-tight">
              SummerSchool Hub
            </span>
          </Link>

          {/* Nav links */}
          <nav className="flex items-center gap-1">
            {navLink('/sessions', 'Sessions')}
            {navLink('/my-registrations', 'My Registrations')}
            {user.role === 'ADMIN' && (
              <>
                {navLink('/admin/users', 'Users')}
                <Link
                  href="/admin/sessions/new"
                  className="text-sm font-bold px-3 py-1.5 rounded-lg border-2 border-black bg-red-400 text-black hover:bg-red-500 shadow-[2px_2px_0_#000] transition-all"
                >
                  + New Session
                </Link>
              </>
            )}
          </nav>

          {/* User */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-yellow-400 border-2 border-black flex items-center justify-center text-xs font-black text-black">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span className="text-gray-800 text-sm font-semibold">{user.name}</span>
              {user.role === 'ADMIN' && (
                <span className="text-xs font-bold bg-purple-200 text-purple-900 border-2 border-purple-900 px-2 py-0.5 rounded-full">
                  Admin
                </span>
              )}
            </div>
            <button
              onClick={logout}
              className="text-xs font-bold text-gray-600 hover:text-black border-2 border-transparent hover:border-black px-2 py-1 rounded-lg transition-all"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
