# Clawdbot Dashboard - Project Brief

**Project**: Clawdbot AI System Dashboard  
**Date**: January 28, 2026  
**Status**: Initiated

## Overview

A mobile-friendly real-time dashboard for visualizing the Clawdbot AI system, providing instant insights into system health, token usage, costs, and skills status.

## Requirements Summary

### Core Features (MVP)
1. **System Health** - Real-time status, uptime, active sessions
2. **Token Usage & Costs** - Usage metrics, cost tracking, trends
3. **Skills List & Status** - Installed skills, availability, descriptions

### Technical Requirements
- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Express + TypeScript
- **Data Source**: Live Clawdbot API/config data
- **Updates**: Real-time (WebSocket or polling)
- **Auth**: None required
- **Deployment**: Remote accessible (external IP)

### UX Requirements
- Mobile-first responsive design
- Compact, easy-to-scan layout
- Clean, modern interface
- Fast loading, smooth updates

## Success Criteria
- Dashboard loads in < 3 seconds
- Real-time updates every 5-10 seconds
- Works on mobile and desktop
- Accessible from external network

## Deployment Target
- Server: Current VM (38.143.19.241)
- Ports: TBD (avoid conflicts with todo app on 8080/3005)
