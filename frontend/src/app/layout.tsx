import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: 'IET SummerSchool Hub',
  description: 'Register for workshop sessions at IET Summer School 2.0',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="light">
      <body style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {/* Halftone dot overlay */}
        <div className="fixed inset-0 pointer-events-none -z-10 halftone" />

        <AuthProvider>
          <Navbar />
          <main className="relative">{children}</main>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#fff',
                color: '#0f0f0f',
                border: '2px solid #0f0f0f',
                borderRadius: '12px',
                boxShadow: '3px 3px 0 #0f0f0f',
                fontSize: '14px',
                fontWeight: '600',
              },
              success: { iconTheme: { primary: '#22c55e', secondary: '#fff' } },
              error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
