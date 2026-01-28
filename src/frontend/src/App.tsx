import { useState, useEffect, useCallback } from 'react';
import { StatusData, SkillsData, HealthData } from './types';
import HealthCard from './components/HealthCard';
import TokenCard from './components/TokenCard';
import SkillsCard from './components/SkillsCard';

const POLL_INTERVAL = 5000; // 5 seconds

function App() {
  const [status, setStatus] = useState<StatusData | null>(null);
  const [skills, setSkills] = useState<SkillsData | null>(null);
  const [health, setHealth] = useState<HealthData | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const [statusRes, skillsRes, healthRes] = await Promise.all([
        fetch('/api/status'),
        fetch('/api/skills'),
        fetch('/api/health'),
      ]);

      if (!statusRes.ok || !skillsRes.ok || !healthRes.ok) {
        throw new Error('Failed to fetch data');
      }

      const [statusData, skillsData, healthData] = await Promise.all([
        statusRes.json(),
        skillsRes.json(),
        healthRes.json(),
      ]);

      setStatus(statusData);
      setSkills(skillsData);
      setHealth(healthData);
      setLastUpdate(new Date());
      setError(null);
    } catch (err) {
      setError('Failed to connect to API');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, POLL_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchData]);

  const session = status?.sessions?.recent?.[0];

  return (
    <div className="min-h-screen bg-dark-900 text-white p-4 pb-20">
      {/* Header */}
      <header className="text-center mb-6">
        <h1 className="text-2xl font-bold flex items-center justify-center gap-2">
          <span>🦞</span>
          <span>Clawdbot Dashboard</span>
        </h1>
        {lastUpdate && (
          <p className="text-xs text-gray-500 mt-1">
            Updated: {lastUpdate.toLocaleTimeString()}
            {loading && <span className="ml-2 animate-pulse">⟳</span>}
          </p>
        )}
      </header>

      {/* Error state */}
      {error && (
        <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 mb-4 text-center">
          <p className="text-red-400">{error}</p>
          <button
            onClick={fetchData}
            className="mt-2 px-4 py-1 bg-red-500 rounded text-sm hover:bg-red-600 transition"
          >
            Retry
          </button>
        </div>
      )}

      {/* Dashboard Cards */}
      <div className="space-y-4 max-w-lg mx-auto">
        <HealthCard
          health={health}
          session={session}
          os={status?.os}
          channels={status?.channelSummary}
        />
        
        <TokenCard session={session} />
        
        <SkillsCard skills={skills?.skills || []} />
      </div>

      {/* Footer */}
      <footer className="text-center text-xs text-gray-600 mt-8">
        <p>Clawdbot AI System Monitor</p>
      </footer>
    </div>
  );
}

export default App;
