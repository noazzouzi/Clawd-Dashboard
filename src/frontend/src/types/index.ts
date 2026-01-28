export interface Session {
  key: string;
  kind: string;
  model: string;
  totalTokens: number;
  contextTokens: number;
  percentUsed: number;
  inputTokens: number;
  outputTokens: number;
  updatedAt: number;
  age: number;
}

export interface StatusData {
  sessions?: {
    recent: Session[];
    count: number;
    defaults: {
      model: string;
      contextTokens: number;
    };
  };
  os?: {
    platform: string;
    label: string;
  };
  heartbeat?: {
    agents: { agentId: string; enabled: boolean; every: string }[];
  };
  channelSummary?: string[];
}

export interface Skill {
  name: string;
  description: string;
  emoji?: string;
  eligible: boolean;
  disabled: boolean;
  source: string;
  missing?: {
    bins: string[];
    env: string[];
    os: string[];
  };
}

export interface SkillsData {
  skills: Skill[];
  workspaceDir?: string;
}

export interface HealthData {
  status: string;
  timestamp: string;
  details: string;
}
