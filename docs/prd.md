# Product Requirements Document - Clawdbot Dashboard

**Project**: Clawdbot AI System Dashboard  
**Version**: 1.0  
**Date**: January 28, 2026  
**Author**: PM Agent (Atem)

---

## Executive Summary

A mobile-friendly real-time dashboard providing visual insights into the Clawdbot AI system, including system health, token usage/costs, and skills status.

## Problem Statement

### The Problem
Currently, monitoring Clawdbot requires CLI commands which isn't convenient for quick status checks or remote monitoring from mobile devices.

### Our Solution
A clean, responsive web dashboard that displays key system metrics in real-time, accessible from any device on any network.

## User Persona

### Primary: Noa (System Operator)
- **Role**: AI System Administrator
- **Goals**: Quick visibility into system status, token spending, and available capabilities
- **Pain Points**: Need to SSH in and run CLI commands for status checks
- **Success Metrics**: Can check system status in < 5 seconds from phone

## Functional Requirements

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-001 | Display system health status (uptime, gateway status) | Must | Pending |
| FR-002 | Show real-time token usage with context percentage | Must | Pending |
| FR-003 | Display token costs/spending (if available) | Must | Pending |
| FR-004 | List all skills with status (ready/missing) | Must | Pending |
| FR-005 | Auto-refresh data every 5-10 seconds | Must | Pending |
| FR-006 | Mobile-responsive compact layout | Must | Pending |
| FR-007 | Show active sessions with model info | Should | Pending |
| FR-008 | Display channel status (Telegram, etc.) | Should | Pending |
| FR-009 | Show cron jobs status | Could | Pending |

## Non-Functional Requirements

| ID | Requirement | Target Metric |
|----|-------------|---------------|
| NFR-001 | Performance | Page load < 3 seconds |
| NFR-002 | Refresh Rate | Data updates every 5-10 seconds |
| NFR-003 | Availability | Accessible from external network |
| NFR-004 | Responsiveness | Works on mobile (320px+) |
| NFR-005 | Security | No authentication required (private use) |

## Features Overview

### MVP Features (Must Have)

#### 1. System Health Card
- Gateway status (running/stopped)
- Uptime indicator
- Current model in use
- OS/version info

#### 2. Token Usage Card
- Current session tokens (used/total)
- Context percentage with visual bar
- Input/output token counts
- Cost estimate (if available from CLI)

#### 3. Skills Overview Card
- Total skills count (ready/total)
- List of skills with status icons
- Skill descriptions on hover/tap
- Filter: All / Ready / Missing

### Future Features (Phase 2)
- Session history
- Memory file browser
- Cron job management
- Real-time log viewer

## UI Design

### Layout (Mobile-First)
```
┌─────────────────────────┐
│     🦞 Clawdbot         │
│     Dashboard           │
├─────────────────────────┤
│ ┌─────────────────────┐ │
│ │   System Health     │ │
│ │   ● Online          │ │
│ │   Model: opus-4.5   │ │
│ │   Uptime: 2h 15m    │ │
│ └─────────────────────┘ │
├─────────────────────────┤
│ ┌─────────────────────┐ │
│ │   Token Usage       │ │
│ │   ████████░░░ 61k   │ │
│ │   30% of 200k       │ │
│ │   Est: $0.42        │ │
│ └─────────────────────┘ │
├─────────────────────────┤
│ ┌─────────────────────┐ │
│ │   Skills (9/49)     │ │
│ │   ✓ github          │ │
│ │   ✓ clawdhub        │ │
│ │   ✗ 1password       │ │
│ │   [View All...]     │ │
│ └─────────────────────┘ │
└─────────────────────────┘
```

### Color Scheme
- Background: Dark (#0f172a)
- Cards: Slate (#1e293b)
- Accent: Cyan (#06b6d4)
- Success: Green (#22c55e)
- Warning: Yellow (#eab308)
- Error: Red (#ef4444)
- Text: White/Gray

## Success Metrics

| Metric | Target |
|--------|--------|
| Page Load Time | < 3 seconds |
| Data Freshness | < 10 seconds |
| Mobile Usability | Works on 320px+ |
| External Access | Via public IP |

## Out of Scope (v1)

- User authentication
- Multi-agent management UI
- Configuration editing
- Log viewing
- Memory file browser

## Deployment

- **Server**: VM at 38.143.19.241
- **Frontend Port**: 8081 (avoid conflict with todo app)
- **Backend Port**: 3006 (avoid conflict with todo app)
- **Access**: http://38.143.19.241:8081

---
*PRD created as part of BMAD workflow* 📋
