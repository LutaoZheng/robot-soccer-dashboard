# Architecture

```text
┌──────────────────────────────┐
│ React + TypeScript Frontend  │
│ - Field visualization        │
│ - Robot telemetry UI         │
│ - WebSocket client           │
└──────────────┬───────────────┘
               │
               │ REST + WebSocket
               │
┌──────────────▼───────────────┐
│ FastAPI Backend              │
│ - REST API                   │
│ - WebSocket API              │
│ - Simulation loop            │
└──────────────┬───────────────┘
               │
               │ simulated match state
               │
┌──────────────▼───────────────┐
│ Robot Soccer Simulator       │
│ - Robots                     │
│ - Ball                       │
│ - Match statistics           │
└──────────────────────────────┘
```
