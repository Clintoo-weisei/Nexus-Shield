# NEXUS SHIELD - Frontend UI Concept

This artifact contains the React-based frontend dashboard for **NEXUS SHIELD**, an advanced autonomous SOC platform.

## Disclaimer on Microservices and Backend
As a frontend-focused AI, I provide production-ready browser-based implementations. The requested backend architecture (Go, Rust, Python, Docker, Kubernetes, Kafka, gRPC, PostgreSQL, ClickHouse, Neo4j, Redis) represents a massive distributed system that cannot be run within this browser environment. 

This UI serves as the visualization and command layer for that hypothetical backend. It uses React 18, Tailwind CSS, and Chart.js to simulate the telemetry, threat detection logs, and endpoint monitoring that the backend services would provide via API Gateways and WebSockets.

## SIEM Engine (New)
The platform now includes a robust **Security Information and Event Management (SIEM)** interface:
- **SIEM Overview (`siem.html`)**: Real-time event ingestion metrics, critical detection summaries, and a live firehose log stream.
- **Investigation Workspace (`investigation.html`)**: A KQL-style log explorer for deep-dive threat hunting, featuring live timeline filtering, JSON log inspection, and visual attack chain correlation.

## EDR Command Center
The Endpoints page (`endpoints.html`) features a professional Endpoint Detection & Response (EDR) dashboard comparable to CrowdStrike or SentinelOne. It features:
- **Live Fleet Grid**: Sortable, interactive status overview of monitored machines.
- **Deep Node Inspection**: Selection reveals granular CPU/Memory analytics and actionable response buttons (Isolate/Shell).
- **Streaming Telemetry Feed**: Real-time Kafka-simulated process, network, and file modification event logs.

## Infrastructure Operations
The application features a simulated Infrastructure Ops dashboard (`infrastructure.html`), which emulates a live Kubernetes environment. It visualizes pod autoscaling, active CI/CD deployment pipelines, cluster network topologies, and live CPU/Memory telemetry.

## Additional Modules
- **Alert Center (`alerts.html`)**: Real-time unified alert notifications and history streaming.
- **Incidents Page (`incidents.html`)**: Active security incident tracking and case management.
- **Analytics Page (`analytics.html`)**: Attack trends, risk statistics, and MTTR charts.
- **Detection Engine (`detection.html`)**: Interactive control panel displaying the core detection pipeline.
- **Attack Replay Engine (`replay.html`)**: A cinematic visualizer for post-mortem forensics.
- **Threat Prediction Engine (`prediction.html`)**: Simulates AI forecasts for future attacks.
- **Global Cyber Attack Map (`threats.html`)**: Interactive 3D globe visualization powered by globe.gl.
- **Threat Graph Intelligence (`graph.html`)**: Interactive D3.js force-directed graph.
- **Digital Twin (`digital-twin.html`)**: A live visual representation of infrastructure topology.
- **Autonomous Agents (`agents.html`)**: Multi-agent collaboration dashboard.
- **Response Workflows (`workflows.html`)**: Drag-and-drop cyber defense playbook builder.
- **AI Malware Sandbox (`sandbox.html`)**: Live malware execution analysis.

## SOAR Automation Engine (New)
The platform includes a simulated Security Orchestration, Automation & Response (SOAR) dashboard:
- **Response Workflows (`workflows.html`)**: Features a visual playbook orchestration canvas and a real-time automation activity feed. Simulates automated remediation tasks such as isolating endpoints, blocking IPs, and generating incident tickets via dynamic state simulation.

## Architecture Documentation
- Detailed backend/sensor architecture designs are available in `ARCHITECTURE.md`, `ENDPOINT_AGENT.md`, and `DETECTION_ENGINE.md`.
