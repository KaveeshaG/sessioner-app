import { Session } from '../types';

interface SessionCardProps {
  session: Session;
  isRegistered: boolean;
  onRegister: (sessionId: string) => void;
  isLoading?: boolean;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}
function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export default function SessionCard({ session, isRegistered, onRegister, isLoading }: SessionCardProps) {
  const confirmed = session._count?.registrations ?? 0;
  const spotsLeft = session.capacity - confirmed;
  const isFull = spotsLeft <= 0;
  const fillPct = Math.min((confirmed / session.capacity) * 100, 100);

  return (
    <div className="comic-card p-5 flex flex-col gap-4 group">
      {/* Header stripe */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="text-black font-black text-base leading-snug">{session.title}</h3>
          <p className="text-gray-500 text-xs mt-1 line-clamp-2 leading-relaxed font-medium">
            {session.description}
          </p>
        </div>
        {isRegistered && (
          <span className="shrink-0 text-xs font-black bg-green-400 text-black border-2 border-black px-2.5 py-1 rounded-full shadow-[2px_2px_0_#000]">
            ✓ IN
          </span>
        )}
      </div>

      {/* Meta */}
      <div className="flex flex-col gap-1 text-xs font-semibold text-gray-600">
        <span>👤 {session.speaker_name}</span>
        <span>📍 {session.room}</span>
        <span>🕐 {formatDate(session.start_time)} · {formatTime(session.start_time)}–{formatTime(session.end_time)}</span>
      </div>

      {/* Capacity bar */}
      <div>
        <div className="flex justify-between text-xs font-black mb-1">
          <span className={isFull ? 'text-red-600' : 'text-gray-700'}>
            {isFull ? '🔴 FULL' : `${spotsLeft} spot${spotsLeft !== 1 ? 's' : ''} left`}
          </span>
          <span className="text-gray-400">{confirmed}/{session.capacity}</span>
        </div>
        <div className="h-2 w-full bg-gray-200 border border-black rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 border-r border-black ${
              fillPct >= 90 ? 'bg-red-400' : fillPct >= 70 ? 'bg-yellow-400' : 'bg-green-400'
            }`}
            style={{ width: `${fillPct}%` }}
          />
        </div>
      </div>

      {/* Button */}
      {isRegistered ? (
        <button disabled className="w-full py-2.5 rounded-xl font-black text-sm border-2 border-black bg-green-400 text-black cursor-default shadow-[3px_3px_0_#000] flex items-center justify-center gap-2">
          ✓ You&apos;re Registered!
        </button>
      ) : (
        <button
          onClick={() => onRegister(session.id)}
          disabled={isFull || isLoading}
          className="w-full py-2.5 rounded-xl font-black text-sm border-2 border-black transition-all duration-150
            bg-yellow-400 hover:bg-yellow-300 text-black shadow-[3px_3px_0_#000]
            hover:shadow-[5px_5px_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5
            active:shadow-[1px_1px_0_#000] active:translate-x-1 active:translate-y-1
            disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none disabled:cursor-not-allowed disabled:translate-x-0 disabled:translate-y-0"
        >
          {isLoading ? 'Registering...' : isFull ? '🔴 Session Full' : '⚡ Register Now'}
        </button>
      )}
    </div>
  );
}
