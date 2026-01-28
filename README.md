# 🦞 Clawdbot Dashboard

A mobile-friendly, real-time dashboard for monitoring your Clawdbot AI system.

![Dashboard Preview](docs/preview.png)

## Features

- **💚 System Health** - Real-time online/offline status, current model, channels
- **📊 Token Usage** - Context usage, input/output tokens, cost estimates
- **🧩 Skills Status** - Full skills inventory with ready/missing filter
- **📱 Mobile-First** - Responsive design that works on any screen size
- **🔄 Real-Time** - Auto-refreshes every 5 seconds

## Quick Start

### Prerequisites
- Node.js 20+
- Clawdbot installed and running

### Installation

```bash
# Clone the repo
git clone https://github.com/noazzouzi/Clawd-Dashboard.git
cd Clawd-Dashboard

# Install backend dependencies
cd src/backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Build frontend
npm run build

# Start the server
cd ../backend
npm run build
npm start
```

The dashboard will be available at `http://localhost:3006`

### External Access

The server binds to `0.0.0.0:3006` by default, making it accessible from your network.

## Project Structure

```
Clawd-Dashboard/
├── docs/                    # Documentation
│   ├── prd.md              # Product Requirements
│   └── architecture.md     # Technical Architecture
├── src/
│   ├── backend/            # Express API server
│   │   └── src/
│   │       ├── index.ts    # Entry point
│   │       ├── routes/     # API routes
│   │       └── services/   # Clawdbot CLI wrapper
│   └── frontend/           # React dashboard
│       └── src/
│           ├── App.tsx     # Main component
│           └── components/ # UI components
├── ACTIVITY_LOG.md         # BMAD agent activity log
└── README.md
```

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/status` | Full system status from Clawdbot |
| `GET /api/skills` | List of all skills with status |
| `GET /api/health` | Simple health check |

## Tech Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS + Vite
- **Backend**: Express + TypeScript
- **Data**: Clawdbot CLI with JSON output

## Built With BMAD

This project was built using the [BMAD methodology](https://github.com/bmad-code-org/BMAD-METHOD) (Breakthrough Method of Agile AI Driven Development) with specialized AI agents:

- 👔 **CEO** - Project orchestration
- 📋 **PM** - Requirements & planning
- 🏗️ **Architect** - Technical design
- 💻 **Developer** - Implementation
- 🔍 **QA** - Testing & validation

See [ACTIVITY_LOG.md](ACTIVITY_LOG.md) for detailed agent contributions.

## License

MIT

---

*Built by Atem & the BMAD agent team* 👁️
