import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const cache: Map<string, CacheEntry<unknown>> = new Map();
const CACHE_TTL = 3000; // 3 seconds

async function cachedExec<T>(command: string, cacheKey: string): Promise<T> {
  const now = Date.now();
  const cached = cache.get(cacheKey);
  
  if (cached && now - cached.timestamp < CACHE_TTL) {
    return cached.data as T;
  }
  
  try {
    const { stdout } = await execAsync(command, { timeout: 10000 });
    const data = JSON.parse(stdout);
    cache.set(cacheKey, { data, timestamp: now });
    return data;
  } catch (error) {
    // If we have stale cache, return it on error
    if (cached) {
      return cached.data as T;
    }
    throw error;
  }
}

export async function getStatus(): Promise<unknown> {
  return cachedExec('clawdbot status --json', 'status');
}

export async function getSkills(): Promise<unknown> {
  return cachedExec('clawdbot skills list --json', 'skills');
}

export async function getSessions(): Promise<unknown> {
  try {
    const { stdout } = await execAsync('clawdbot sessions list --json 2>/dev/null || clawdbot sessions list', { timeout: 10000 });
    try {
      return JSON.parse(stdout);
    } catch {
      // Parse text output if JSON fails
      return { raw: stdout };
    }
  } catch (error) {
    return { error: 'Failed to get sessions' };
  }
}

export async function getHealth(): Promise<{ status: string; timestamp: string; details: string }> {
  try {
    const { stdout } = await execAsync('/usr/bin/clawdbot health', { 
      timeout: 5000,
      env: { ...process.env, PATH: '/usr/local/bin:/usr/bin:/bin:/usr/lib/node_modules/.bin' }
    });
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      details: stdout.trim()
    };
  } catch (error) {
    // Try to determine status from other means
    try {
      const status = await getStatus();
      if (status && typeof status === 'object') {
        return {
          status: 'ok',
          timestamp: new Date().toISOString(),
          details: 'System running (from status)'
        };
      }
    } catch {}
    return {
      status: 'error',
      timestamp: new Date().toISOString(),
      details: 'Failed to get health'
    };
  }
}

export async function getCronJobs(): Promise<unknown> {
  try {
    const { stdout } = await execAsync('clawdbot cron list --json 2>/dev/null || echo "[]"', { timeout: 5000 });
    try {
      return JSON.parse(stdout);
    } catch {
      return { raw: stdout };
    }
  } catch {
    return [];
  }
}
