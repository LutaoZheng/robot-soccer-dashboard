# Robot Soccer — Real-Time Robot Monitoring Dashboard

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi&logoColor=white)
![WebSocket](https://img.shields.io/badge/WebSocket-Realtime-173B57)
![D3.js](https://img.shields.io/badge/D3.js-Visualization-F9A03C?logo=d3.js&logoColor=white)

A full-stack real-time monitoring dashboard for visualizing simulated robot soccer match state, including robot positions, trajectories, ball movement, match status, and REST-based statistics.

## Demo

> Screenshot/GIF placeholder: add a short demo GIF showing the moving robots, ball, trajectories, and match statistics panel.

```text
docs/demo-placeholder.gif
```

## Tech Stack

- Frontend: React, TypeScript, Vite, SVG, D3.js
- Backend: Python, FastAPI, Pydantic
- Realtime: WebSocket streaming at 100ms intervals
- API: REST endpoint for match statistics

## Core Features

- Real-time WebSocket stream for robot, ball, and match state
- Rule-based robot soccer simulation with role-specific behavior
- Six robots across blue and red teams: striker, defender, goalkeeper
- SVG soccer field visualization with D3 coordinate scaling
- Recent robot trajectory rendering for movement history
- Ball visualization with live position updates
- Match status display: score, time, phase
- REST statistics panel refreshed every 2 seconds
- JSON debug panel for inspecting the latest WebSocket payload

## Architecture

```text
┌──────────────────────────────────────────────┐
│ React + TypeScript Frontend                  │
│ - SVG soccer field                           │
│ - D3 coordinate scaling + trajectory paths   │
│ - WebSocket client                           │
│ - REST statistics polling                    │
└───────────────┬──────────────────────────────┘
                │
                │ WebSocket /ws/robots
                │ REST GET /api/match/stats
                │
┌───────────────▼──────────────────────────────┐
│ FastAPI Backend                              │
│ - WebSocket streaming endpoint               │
│ - REST statistics endpoint                   │
│ - Shared simulator state                     │
└───────────────┬──────────────────────────────┘
                │
                │ rule-based simulation loop
                │
┌───────────────▼──────────────────────────────┐
│ Robot Soccer Simulator                       │
│ - Robot role behaviors                       │
│ - Ball movement                              │
│ - Match state and statistics                 │
└──────────────────────────────────────────────┘
```

## Project Structure

```text
robot-soccer-dashboard/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── simulator.py
│   │   ├── state.py
│   │   └── websocket.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── SoccerField.tsx
│   │   ├── hooks/
│   │   │   ├── useMatchStats.ts
│   │   │   └── useRobotStream.ts
│   │   ├── types/
│   │   │   └── robot.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── docs/
│   └── architecture.md
├── .gitignore
└── README.md
```

## Run Locally

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend runs at:

```text
http://localhost:8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## REST API

### Health Check

```http
GET /health
```

Response:

```json
{
  "status": "ok"
}
```

### Match Statistics

```http
GET /api/match/stats
```

Response:

```json
{
  "robots_tracked": 6,
  "average_battery": 95.2,
  "ball_speed": 0.041,
  "match_time": 42,
  "score": {
    "blue": 0,
    "red": 0
  },
  "phase": "playing"
}
```

## WebSocket API

### Robot Stream

```text
ws://localhost:8000/ws/robots
```

Payload example:

```json
{
  "robots": [
    {
      "id": 1,
      "team": "blue",
      "role": "striker",
      "x": 0.84,
      "y": 0.12,
      "vx": 0.03,
      "vy": -0.09,
      "battery": 98
    }
  ],
  "ball": {
    "x": 0.4,
    "y": -0.2,
    "vx": 0.03,
    "vy": 0.02
  },
  "match": {
    "time": 42,
    "phase": "playing",
    "score": {
      "blue": 0,
      "red": 0
    }
  }
}
```

## Simulation Logic

- Strikers move toward the ball.
- Defenders stay in their own half and position between the ball and goal.
- Goalkeepers remain near the goal and track the ball's vertical position.
- Robot velocity is capped to prevent unrealistic jumps.
- Robot and ball positions are clamped to field boundaries.

## Resume Bullet Points

- Built a full-stack real-time robot soccer monitoring dashboard using React, TypeScript, FastAPI, WebSocket, and D3.js.
- Designed a 100ms WebSocket streaming pipeline for live robot, ball, and match state updates.
- Implemented rule-based robot simulation with role-specific striker, defender, and goalkeeper behavior.
- Created an SVG-based field visualization with D3 coordinate scaling and trajectory rendering.
- Added REST statistics API and frontend polling panel for match summary metrics.
- Structured the project for GitHub portfolio use with clear frontend/backend boundaries and documented APIs.

## GitHub Repository Suggestions

Repository description:

```text
Real-time robot soccer monitoring dashboard built with React, TypeScript, D3.js, FastAPI, WebSocket, and REST APIs.
```

Topics:

```text
react, typescript, vite, d3, fastapi, websocket, python, realtime-dashboard, robotics, simulation, data-visualization, full-stack
```

Badge ideas:

- React / TypeScript / FastAPI / D3.js stack badges
- Build status badge after GitHub Actions is added
- License badge after choosing a license
- Python version badge
- Node/Vite badge
