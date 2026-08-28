'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useAuth } from '../../../contexts/AuthContext';
import api from '../../../lib/api';
import LoadingSpinner from '../../../components/LoadingSpinner';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'ADMIN';
  created_at: string;
  _count: { registrations: number };
}

export default function AdminUsersPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'ADMIN')) router.push('/sessions');
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user || user.role !== 'ADMIN') return;
    api.get('/admin/users')
      .then((res) => setUsers(res.data.data))
      .catch(() => toast.error('Failed to load users'))
      .finally(() => setIsLoading(false));
  }, [user]);

  const handleRoleToggle = async (targetUser: AdminUser) => {
    const newRole = targetUser.role === 'ADMIN' ? 'STUDENT' : 'ADMIN';
    setUpdatingId(targetUser.id);
    try {
      await api.patch(`/admin/users/${targetUser.id}/role`, { role: newRole });
      setUsers((prev) =>
        prev.map((u) => u.id === targetUser.id ? { ...u, role: newRole } : u)
      );
      toast.success(`${targetUser.name} is now ${newRole}`);
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to update role');
    } finally {
      setUpdatingId(null);
    }
  };

  if (authLoading || isLoading) return <LoadingSpinner />;

  const admins = users.filter((u) => u.role === 'ADMIN');
  const students = users.filter((u) => u.role === 'STUDENT');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <div className="inline-block bg-purple-400 border-2 border-black px-3 py-1 rounded-lg shadow-[2px_2px_0_#000] mb-2">
          <span className="text-xs font-black text-black uppercase tracking-widest">Admin Panel</span>
        </div>
        <h1 className="text-3xl font-black text-black">User Management</h1>
        <p className="text-gray-500 text-sm font-semibold mt-1">
          {users.length} registered user{users.length !== 1 ? 's' : ''} · {admins.length} admin{admins.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="space-y-2">
        {/* Admins */}
        {admins.length > 0 && (
          <>
            <p className="text-gray-400 text-xs font-black uppercase tracking-widest pb-1">Admins</p>
            {admins.map((u) => (
              <UserRow key={u.id} u={u} currentUserId={user!.id} updatingId={updatingId} onToggle={handleRoleToggle} />
            ))}
            <div className="pt-2" />
          </>
        )}

        {/* Students */}
        <p className="text-gray-400 text-xs font-black uppercase tracking-widest pb-1">Students</p>
        {students.length === 0 ? (
          <div className="comic-card p-8 text-center text-gray-400 font-semibold text-sm">No students yet</div>
        ) : (
          students.map((u) => (
            <UserRow key={u.id} u={u} currentUserId={user!.id} updatingId={updatingId} onToggle={handleRoleToggle} />
          ))
        )}
      </div>
    </div>
  );
}

function UserRow({
  u,
  currentUserId,
  updatingId,
  onToggle,
}: {
  u: AdminUser;
  currentUserId: string;
  updatingId: string | null;
  onToggle: (u: AdminUser) => void;
}) {
  const isSelf = u.id === currentUserId;
  const isUpdating = updatingId === u.id;

  return (
    <div className="comic-card px-5 py-4 flex items-center gap-4">
      {/* Avatar */}
      <div className={`w-9 h-9 rounded-full border-2 border-black flex items-center justify-center text-sm font-black shrink-0 ${
        u.role === 'ADMIN' ? 'bg-purple-400' : 'bg-yellow-400'
      }`}>
        {u.name.charAt(0).toUpperCase()}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-black font-black text-sm truncate">{u.name}</p>
          {isSelf && (
            <span className="text-xs font-bold text-gray-400 border border-gray-300 px-1.5 py-0.5 rounded-full">you</span>
          )}
        </div>
        <p className="text-gray-500 text-xs font-medium truncate">{u.email}</p>
      </div>

      {/* Sessions count */}
      <div className="hidden sm:block text-center shrink-0">
        <p className="text-black font-black text-sm">{u._count.registrations}</p>
        <p className="text-gray-400 text-xs font-semibold">sessions</p>
      </div>

      {/* Role badge */}
      <span className={`shrink-0 text-xs font-black border-2 border-black px-2.5 py-1 rounded-full shadow-[2px_2px_0_#000] ${
        u.role === 'ADMIN' ? 'bg-purple-400 text-black' : 'bg-gray-100 text-gray-600'
      }`}>
        {u.role}
      </span>

      {/* Toggle button */}
      <button
        onClick={() => onToggle(u)}
        disabled={isSelf || isUpdating}
        className="shrink-0 text-xs font-black border-2 border-black px-3 py-1.5 rounded-lg shadow-[2px_2px_0_#000]
          hover:shadow-[3px_3px_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5
          transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-x-0 disabled:translate-y-0
          bg-white text-black"
      >
        {isUpdating ? '...' : u.role === 'ADMIN' ? '→ Student' : '→ Admin'}
      </button>
    </div>
  );
}
