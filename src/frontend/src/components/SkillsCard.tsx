import { useState } from 'react';
import { Skill } from '../types';

interface SkillsCardProps {
  skills: Skill[];
}

type FilterType = 'all' | 'ready' | 'missing';

export default function SkillsCard({ skills }: SkillsCardProps) {
  const [filter, setFilter] = useState<FilterType>('all');
  const [expanded, setExpanded] = useState(false);

  const readySkills = skills.filter(s => s.eligible);
  const missingSkills = skills.filter(s => !s.eligible);

  const filteredSkills = filter === 'all' 
    ? skills 
    : filter === 'ready' 
      ? readySkills 
      : missingSkills;

  const displaySkills = expanded ? filteredSkills : filteredSkills.slice(0, 5);

  return (
    <div className="bg-dark-800 rounded-xl p-4 shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <span>🧩</span>
          Skills
        </h2>
        <span className="text-sm text-gray-400">
          <span className="text-green-400">{readySkills.length}</span>
          <span className="mx-1">/</span>
          <span>{skills.length}</span>
        </span>
      </div>

      {/* Filter buttons */}
      <div className="flex gap-2 mb-3">
        {(['all', 'ready', 'missing'] as FilterType[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition ${
              filter === f
                ? 'bg-cyan-500 text-white'
                : 'bg-dark-700 text-gray-400 hover:bg-dark-600'
            }`}
          >
            {f === 'all' ? 'All' : f === 'ready' ? '✓ Ready' : '✗ Missing'}
          </button>
        ))}
      </div>

      {/* Skills list */}
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {displaySkills.map((skill) => (
          <div
            key={skill.name}
            className="flex items-center gap-2 p-2 bg-dark-700 rounded-lg hover:bg-dark-600 transition"
          >
            <span className="text-lg">{skill.emoji || '📦'}</span>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{skill.name}</p>
              <p className="text-xs text-gray-500 truncate">{skill.description}</p>
            </div>
            <span
              className={`text-xs px-2 py-0.5 rounded ${
                skill.eligible
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-red-500/20 text-red-400'
              }`}
            >
              {skill.eligible ? '✓' : '✗'}
            </span>
          </div>
        ))}
      </div>

      {/* Show more/less */}
      {filteredSkills.length > 5 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full mt-3 text-sm text-cyan-400 hover:text-cyan-300 transition"
        >
          {expanded ? 'Show Less ↑' : `Show All (${filteredSkills.length}) ↓`}
        </button>
      )}
    </div>
  );
}
