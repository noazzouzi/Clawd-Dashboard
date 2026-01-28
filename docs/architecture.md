# System Architecture - Clawdbot Dashboard

**Project**: Clawdbot Dashboard  
**Version**: 1.0  
**Date**: January 28, 2026  
**Author**: Architect Agent (Atem)

---

## Overview

A lightweight real-time dashboard with a Node.js backend that wraps Clawdbot CLI commands and a React frontend for visualization.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    BROWSER (Mobile/Desktop)                  │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │              React + TypeScript + Tailwind              │ │
│  │                                                         │ │
│  │  Dashboard.tsx → Cards → Health/Tokens/Skills           │ │
│  └────────────────────────────┬───────────────────────────┘ │
└───────────────────────────────┼─────────────────────────────┘
                                │ HTTP (polling every 5s)
                                ▼
┌─────────────────────────────────────────────────────────────┐
│                 EXPRESS API SERVER (:3006)                   │
│                                                              │
│  GET /api/status   → clawdbot status --json                 │
│  GET /api/skills   → clawdbot skills list --json            │
│  GET /api/sessions → clawdbot sessions list                 │
│  GET /api/health   → clawdbot health                        │
│                                                              │
└─────────────────────────────┬───────────────────────────────┘
                              │ exec
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    CLAWDBOT CLI                              │
│                                                              │
│  clawdbot status --json                                      │
│  clawdbot skills list --json                                 │
│  clawdbot sessions list                                      │
│  clawdbot health                                             │
└─────────────────────────────────────────────────────────────┘
```

## Technology Stack

### Frontend
| Technology | Purpose | Version |
|------------|---------|---------|
| React | UI Framework | 18.x |
| TypeScript | Type Safety | 5.x |
| Tailwind CSS | Styling | 3.x |
| Vite | Build Tool | 5.x |

### Backend
| Technology | Purpose | Version |
|------------|---------|---------|
| Node.js | Runtime | 20.x |
| Express | API Server | 4.x |
| TypeScript | Type Safety | 5.x |

## API Specification

### GET /api/status
Returns system status from `clawdbot status --json`

**Response:**
```json
{
  "sessions": {
    "recent": [{
      "key": "agent:main:main",
      "model": "claude-opus-4-5-20251101",
      "totalTokens": 60717,
      "contextTokens": 200000,
      "percentUsed": 30,
      "inputTokens": 8,
      "outputTokens": 574
    }]
  },
  "os": {
    "platform": "linux",
    "label": "linux 6.14.0-37-generic (x64)"
  },
  "heartbeat": {
    "agents": [{ "agentId": "main", "enabled": true }]
  },
  "channelSummary": ["Telegram: configured"]
}
```

### GET /api/skills
Returns skills list from `clawdbot skills list --json`

**Response:**
```json
{
  "skills": [
    {
      "name": "github",
      "description": "Interact with GitHub...",
      "emoji": "📦",
      "eligible": true
    }
  ]
}
```

### GET /api/health
Returns simple health check

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-01-28T23:20:00Z",
  "gateway": "running"
}
```

## Folder Structure

```
clawdbot-dashboard/
├── docs/
│   ├── prd.md
│   └── architecture.md
├── src/
│   ├── backend/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── src/
│   │       ├── index.ts        # Entry point
│   │       ├── routes/
│   │       │   └── api.ts      # API routes
│   │       └── services/
│   │           └── clawdbot.ts # CLI wrapper
│   └── frontend/
│       ├── package.json
│       ├── vite.config.ts
│       ├── tailwind.config.js
│       ├── index.html
│       └── src/
│           ├── main.tsx
│           ├── App.tsx
│           ├── components/
│           │   ├── Dashboard.tsx
│           │   ├── HealthCard.tsx
│           │   ├── TokenCard.tsx
│           │   └── SkillsCard.tsx
│           ├── hooks/
│           │   └── usePolling.ts
│           └── types/
│               └── index.ts
└── tests/
    ├── unit/
    └── e2e/
```

## Data Flow

```
1. Frontend mounts → starts polling timer
2. Every 5 seconds:
   a. Fetch /api/status
   b. Fetch /api/skills
3. Backend receives request
4. Backend executes clawdbot CLI with --json
5. Backend parses and returns JSON
6. Frontend updates state
7. React re-renders cards
```

## Deployment

### Ports
- Frontend: 8081 (served by Vite/static)
- Backend: 3006

### Process Management
```bash
# Backend
cd src/backend && npm run start

# Frontend (production build)
cd src/frontend && npm run build
# Serve via backend static middleware or separate server
```

### External Access
- Bind to 0.0.0.0
- Access via http://38.143.19.241:8081

## Security Considerations

- No authentication (private use only)
- CORS configured for same-origin
- No sensitive data exposed (token masked in CLI output)
- Backend only reads data, no write operations

## Performance

- Polling interval: 5 seconds
- CLI commands cached briefly to prevent overwhelming
- Minimal frontend bundle with Vite
- Tailwind CSS purged for production

---
*Architecture designed as part of BMAD workflow* 🏗️
