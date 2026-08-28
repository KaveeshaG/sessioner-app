'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useAuth } from '../../../../contexts/AuthContext';
import api from '../../../../lib/api';
import LoadingSpinner from '../../../../components/LoadingSpinner';

export default function NewSessionPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', speaker_name: '',
    room: '', start_time: '', end_time: '', capacity: 50,
  });

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'ADMIN')) router.push('/sessions');
  }, [user, authLoading, router]);

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: field === 'capacity' ? Number(e.target.value) : e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await api.post('/sessions', form);
      toast.success('Session created!');
      router.push('/sessions');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to create session');
    } finally {
      setIsLoading(false);
    }
  };

  if (authLoading) return <LoadingSpinner />;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <div className="inline-block bg-red-400 border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0_#000] mb-2">
          <span className="text-xs font-black text-black uppercase tracking-widest">Admin Panel</span>
        </div>
        <h1 className="text-3xl font-black text-black">Create New Session</h1>
        <p className="text-gray-500 text-sm font-semibold mt-1">Add a new workshop session to the schedule</p>
      </div>

      <form onSubmit={handleSubmit} className="comic-card p-8 space-y-5">
        <div>
          <label className="block text-sm font-black text-black mb-1.5 uppercase tracking-wide">Session Title</label>
          <input type="text" value={form.title} onChange={set('title')} required minLength={3}
            className="input-field" placeholder="Backend Development & APIs" />
        </div>

        <div>
          <label className="block text-sm font-black text-black mb-1.5 uppercase tracking-wide">Description</label>
          <textarea value={form.description} onChange={set('description')} required rows={4}
            className="input-field resize-none" placeholder="What will students learn in this session?" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-black text-black mb-1.5 uppercase tracking-wide">Speaker Name</label>
            <input type="text" value={form.speaker_name} onChange={set('speaker_name')} required
              className="input-field" placeholder="Dr. Perera" />
          </div>
          <div>
            <label className="block text-sm font-black text-black mb-1.5 uppercase tracking-wide">Room / Location</label>
            <input type="text" value={form.room} onChange={set('room')} required
              className="input-field" placeholder="Lecture Hall A" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-black text-black mb-1.5 uppercase tracking-wide">Start Time</label>
            <input type="datetime-local" value={form.start_time} onChange={set('start_time')} required
              className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-black text-black mb-1.5 uppercase tracking-wide">End Time</label>
            <input type="datetime-local" value={form.end_time} onChange={set('end_time')} required
              className="input-field" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-black text-black mb-1.5 uppercase tracking-wide">Capacity</label>
          <input type="number" value={form.capacity} onChange={set('capacity')} required min={1} max={1000}
            className="input-field" />
          <p className="text-gray-400 text-xs font-semibold mt-1">Maximum number of attendees</p>
        </div>

        <div className="pt-2">
          <button type="submit" disabled={isLoading} className="btn-primary">
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
                Creating...
              </span>
            ) : '⚡ Create Session'}
          </button>
        </div>
      </form>
    </div>
  );
}
