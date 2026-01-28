import { Session, HealthData } from '../types';

interface HealthCardProps {
  health: HealthData | null;
  session: Session | undefined;
  os: { platform: string; label: string } | undefined;
  channels: string[] | undefined;
}

export default function HealthCard({ health, session, os, channels }: HealthCardProps) {
  const isOnline = health?.status === 'ok';
  const model = session?.model?.split('/').pop() || 'Unknown';
  
  // Calculate uptime from session age
  const formatAge = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    if (hours > 0) return `${hours}h ${minutes % 60}m`;
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
    return `${seconds}s`;
  };

  return (
    <div className="bg-dark-800 rounded-xl p-4 shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <span>💚</span>
          System Health
        </h2>
        <span
          className={`flex items-center gap-1 text-sm font-medium ${
            isOnline ? 'text-green-400' : 'text-red-400'
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-400' : 'bg-red-400'} animate-pulse`} />
          {isOnline ? 'Online' : 'Offline'}
        </span>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-400">Model</span>
          <span className="text-cyan-400 font-mono text-xs">{model}</span>
        </div>
        
        {session?.age && (
          <div className="flex justify-between">
            <span className="text-gray-400">Session Age</span>
            <span className="text-gray-200">{formatAge(session.age)}</span>
          </div>
        )}

        {os && (
          <div className="flex justify-between">
            <span className="text-gray-400">Platform</span>
            <span className="text-gray-200 text-xs">{os.platform}</span>
          </div>
        )}

        {channels && channels.length > 0 && (
          <div className="flex justify-between">
            <span className="text-gray-400">Channels</span>
            <span className="text-green-400 text-xs">
              {channels[0]?.includes('Telegram') ? '✓ Telegram' : channels[0]}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
