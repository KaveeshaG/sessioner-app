'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../lib/api';
import { Session, Registration } from '../../types';
import SessionCard from '../../components/SessionCard';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function SessionsPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [myRegistrations, setMyRegistrations] = useState<Registration[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [registeringId, setRegisteringId] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) router.push('/login');
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    Promise.all([api.get('/sessions'), api.get('/registrations/me')])
      .then(([s, r]) => { setSessions(s.data.data); setMyRegistrations(r.data.data); })
      .catch(() => toast.error('Failed to load sessions'))
      .finally(() => setIsLoading(false));
  }, [user]);

  const handleRegister = async (sessionId: string) => {
    setRegisteringId(sessionId);
    try {
      await api.post('/registrations', { sessionId });
      toast.success('Registered! 🎉');
      const [s, r] = await Promise.all([api.get('/sessions'), api.get('/registrations/me')]);
      setSessions(s.data.data); setMyRegistrations(r.data.data);
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Registration failed');
    } finally {
      setRegisteringId(null);
    }
  };

  const registeredIds = new Set(
    myRegistrations.filter((r) => r.status === 'CONFIRMED').map((r) => r.session_id)
  );

  if (authLoading || isLoading) return <LoadingSpinner />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div>
          <div className="inline-block bg-yellow-400 border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0_#000] mb-2">
            <span className="text-xs font-black text-black uppercase tracking-widest">Workshop Sessions</span>
          </div>
          <h1 className="text-3xl font-black text-black">Pick your sessions ⚡</h1>
          <p className="text-gray-500 text-sm font-semibold mt-1">
            {sessions.length} available · {registeredIds.size} registered
          </p>
        </div>
      </div>

      {sessions.length === 0 ? (
        <div className="comic-card p-20 text-center max-w-sm mx-auto">
          <div className="text-5xl mb-4">📭</div>
          <p className="text-black font-black text-lg">No sessions yet!</p>
          <p className="text-gray-500 text-sm font-medium mt-1">Check back soon.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {sessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              isRegistered={registeredIds.has(session.id)}
              onRegister={handleRegister}
              isLoading={registeringId === session.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
