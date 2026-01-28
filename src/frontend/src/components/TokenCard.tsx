import { Session } from '../types';

interface TokenCardProps {
  session: Session | undefined;
}

// Rough cost estimates per 1M tokens (Anthropic pricing)
const COSTS = {
  'claude-opus-4-5-20251101': { input: 15, output: 75 },
  'claude-sonnet-4-20250514': { input: 3, output: 15 },
  default: { input: 3, output: 15 },
};

export default function TokenCard({ session }: TokenCardProps) {
  if (!session) {
    return (
      <div className="bg-dark-800 rounded-xl p-4 shadow-lg">
        <h2 className="text-lg font-semibold flex items-center gap-2 mb-3">
          <span>📊</span>
          Token Usage
        </h2>
        <p className="text-gray-500 text-sm">No active session</p>
      </div>
    );
  }

  const { totalTokens, contextTokens, percentUsed, inputTokens, outputTokens, model } = session;
  
  // Calculate cost estimate
  const modelKey = model?.split('/').pop() || 'default';
  const costs = COSTS[modelKey as keyof typeof COSTS] || COSTS.default;
  const inputCost = (inputTokens / 1_000_000) * costs.input;
  const outputCost = (outputTokens / 1_000_000) * costs.output;
  const totalCost = inputCost + outputCost;

  // Progress bar color based on usage
  const getProgressColor = (percent: number) => {
    if (percent < 50) return 'bg-green-500';
    if (percent < 75) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const formatNumber = (n: number) => {
    if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
    return n.toString();
  };

  return (
    <div className="bg-dark-800 rounded-xl p-4 shadow-lg">
      <h2 className="text-lg font-semibold flex items-center gap-2 mb-3">
        <span>📊</span>
        Token Usage
      </h2>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-400">Context</span>
          <span className="font-mono">
            {formatNumber(totalTokens)} / {formatNumber(contextTokens)}
          </span>
        </div>
        <div className="h-3 bg-dark-700 rounded-full overflow-hidden">
          <div
            className={`h-full ${getProgressColor(percentUsed)} transition-all duration-500`}
            style={{ width: `${Math.min(percentUsed, 100)}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-1 text-right">{percentUsed}% used</p>
      </div>

      {/* Token breakdown */}
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="bg-dark-700 rounded-lg p-2">
          <p className="text-gray-400 text-xs">Input</p>
          <p className="font-mono text-cyan-400">{formatNumber(inputTokens)}</p>
        </div>
        <div className="bg-dark-700 rounded-lg p-2">
          <p className="text-gray-400 text-xs">Output</p>
          <p className="font-mono text-purple-400">{formatNumber(outputTokens)}</p>
        </div>
      </div>

      {/* Cost estimate */}
      <div className="mt-3 pt-3 border-t border-dark-700">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Est. Cost</span>
          <span className="text-green-400 font-mono">${totalCost.toFixed(4)}</span>
        </div>
      </div>
    </div>
  );
}
