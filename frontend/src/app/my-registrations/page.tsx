'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../lib/api';
import { Registration } from '../../types';
import LoadingSpinner from '../../components/LoadingSpinner';

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  });
}

export default function MyRegistrationsPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) router.push('/login');
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    api.get('/registrations/me')
      .then((res) => setRegistrations(res.data.data))
      .catch(() => toast.error('Failed to load registrations'))
      .finally(() => setIsLoading(false));
  }, [user]);

  const handleCancel = async (id: string) => {
    setCancellingId(id);
    try {
      await api.delete(`/registrations/${id}`);
      toast.success('Registration cancelled');
      setRegistrations((prev) => prev.map((r) => r.id === id ? { ...r, status: 'CANCELLED' as const } : r));
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to cancel');
    } finally {
      setCancellingId(null);
    }
  };

  if (authLoading || isLoading) return <LoadingSpinner />;

  const confirmed = registrations.filter((r) => r.status === 'CONFIRMED');
  const cancelled = registrations.filter((r) => r.status === 'CANCELLED');

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <div className="inline-block bg-yellow-400 border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0_#000] mb-2">
          <span className="text-xs font-black text-black uppercase tracking-widest">My Schedule</span>
        </div>
        <h1 className="text-3xl font-black text-black">My Registrations</h1>
        <p className="text-gray-500 text-sm font-semibold mt-1">
          {confirmed.length} confirmed session{confirmed.length !== 1 ? 's' : ''}
        </p>
      </div>

      {confirmed.length === 0 && cancelled.length === 0 ? (
        <div className="comic-card p-16 text-center">
          <div className="text-5xl mb-4">🗓️</div>
          <p className="text-black font-black text-lg">Nothing registered yet!</p>
          <p className="text-gray-500 text-sm font-medium mt-1 mb-5">Go pick some sessions.</p>
          <Link
            href="/sessions"
            className="inline-block bg-yellow-400 border-2 border-black text-black font-black text-sm px-6 py-2.5 rounded-xl shadow-[3px_3px_0_#000] hover:shadow-[5px_5px_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
          >
            ⚡ Browse Sessions
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {confirmed.map((reg) => (
            <div key={reg.id} className="comic-card p-5 flex items-start gap-4">
              <div className="w-1.5 self-stretch rounded-full bg-yellow-400 border border-black shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="text-black font-black text-sm">{reg.session?.title}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5 text-xs font-semibold text-gray-500">
                  <span>📍 {reg.session?.room}</span>
                  <span>🕐 {reg.session ? formatDateTime(reg.session.start_time) : ''}</span>
                  <span>👤 {reg.session?.speaker_name}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-black bg-green-400 text-black border-2 border-black px-2.5 py-1 rounded-full shadow-[2px_2px_0_#000]">
                  ✓ Confirmed
                </span>
                <button
                  onClick={() => handleCancel(reg.id)}
                  disabled={cancellingId === reg.id}
                  className="text-xs font-bold text-gray-400 hover:text-red-600 transition-colors disabled:opacity-50"
                >
                  {cancellingId === reg.id ? '...' : 'Cancel'}
                </button>
              </div>
            </div>
          ))}

          {cancelled.length > 0 && (
            <>
              <p className="text-gray-400 text-xs font-black uppercase tracking-widest pt-4 pb-1">Cancelled</p>
              {cancelled.map((reg) => (
                <div key={reg.id} className="border-2 border-gray-200 rounded-xl p-5 flex items-start gap-4 opacity-50">
                  <div className="w-1.5 self-stretch rounded-full bg-gray-300 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-gray-500 font-black text-sm line-through">{reg.session?.title}</h3>
                    <p className="text-gray-400 text-xs font-semibold mt-1">📍 {reg.session?.room}</p>
                  </div>
                  <span className="text-xs font-bold text-gray-400 border border-gray-300 px-2.5 py-1 rounded-full shrink-0">Cancelled</span>
                </div>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
