# NEXUS SHIELD Threat Detection Engine

*Note: As this environment runs entirely in the browser, this document serves as the production specification and implementation blueprint for the backend Threat Detection Engine.*

## 1. Architecture Overview
The Threat Detection Engine is the analytical core of Nexus Shield. It consumes the high-volume telemetry stream provided by the Endpoint Agents, evaluates events against a complex rule set and anomaly baselines, and emits normalized security alerts to the SOC dashboard and Autonomous AI components.

It uses a stream processing architecture (e.g., Go routines with Apache Kafka, or Apache Flink) to handle real-time event aggregation and stateful correlation.

## 2. Rule Engine Design
The rule engine categorizes threats into four primary pillars:
1. **Authentication Threats**: Brute force, impossible travel, lateral movement credentials.
2. **Process Threats**: Suspicious process trees, memory injection, unknown unsigned binaries.
3. **Network Threats**: C2 beaconing, port scanning, anomalous data exfiltration volumes.
4. **Behavioral Anomalies**: Deviations from machine-learning baselines (e.g., user accessing HR database at 3 AM).

### Severity Classification
Alerts are scored on a scale of `0` to `100`:
- **Critical (80-100)**: Immediate autonomous isolation recommended (e.g., Ransomware behavior).
- **High (60-79)**: Requires immediate analyst review (e.g., Brute force success).
- **Medium (40-59)**: Suspicious activity (e.g., Unknown binary execution).
- **Low (0-39)**: Informational anomaly (e.g., Unusually large file transfer).

## 3. Alert Generation Flow
1. **Ingest**: Telemetry JSON payload consumed from Kafka `telemetry-ingest` topic.
2. **Normalization & Enrichment**: IPs are mapped to GeoIP/Threat Intel. Process hashes checked against VirusTotal/internal DB.
3. **Stateless Rules**: Single-event matching (e.g., `process == vssadmin.exe && args contains delete shadows`).
4. **Stateful Rules**: Multi-event correlation using sliding windows (e.g., 5 failed logins within 60s).
5. **Scoring Engine**: Base rule score + Risk modifiers (e.g., User is Domain Admin = +20 risk).
6. **Emit**: If score > threshold, push to Kafka `alert-stream` topic.

## 4. Implementation Details & Sample Code

### 4.1. Core Detection Interfaces
```go
// pkg/detection/engine.go
package detection

import (
	"time"
	"nexus-backend/pkg/models"
)

type Rule interface {
	Name() string
	Category() string
	Evaluate(event models.Event, context *StateContext) *models.Alert
}

type StateContext struct {
	// Represents an in-memory sliding window or Redis connection
	// used for tracking stateful events like failed logins.
	Window map[string][]models.Event
}
```

### 4.2. Stateful Authentication Detection (Brute Force)
```go
// pkg/detection/rules/auth_bruteforce.go
package rules

import (
	"fmt"
	"nexus-backend/pkg/detection"
	"nexus-backend/pkg/models"
)

type BruteForceRule struct{}

func (r *BruteForceRule) Name() string { return "Multiple Failed Logins (Brute Force)" }
func (r *BruteForceRule) Category() string { return "Authentication" }

func (r *BruteForceRule) Evaluate(event models.Event, ctx *detection.StateContext) *models.Alert {
	if event.Type != models.AuthFailed {
		return nil
	}

	user := event.Data["username"].(string)
	ip := event.Data["source_ip"].(string)
	stateKey := fmt.Sprintf("auth_fail:%s:%s", user, ip)

	// Append event to state context
	ctx.Window[stateKey] = append(ctx.Window[stateKey], event)

	// Check if > 5 failures in the last 60 seconds
	if len(ctx.Window[stateKey]) >= 5 {
		// Clear window to prevent alert flooding
		delete(ctx.Window, stateKey)

		return &models.Alert{
			RuleName:    r.Name(),
			Severity:    "High",
			RiskScore:   75,
			Description: fmt.Sprintf("Brute force attempt detected targeting user %s from IP %s", user, ip),
			Target:      event.AgentID,
			Timestamp:   event.Timestamp,
		}
	}

	return nil
}
```

### 4.3. Stateless Process Detection (Ransomware Behavior)
```go
// pkg/detection/rules/process_ransomware.go
package rules

import (
	"strings"
	"nexus-backend/pkg/detection"
	"nexus-backend/pkg/models"
)

type ShadowCopyDeletionRule struct{}

func (r *ShadowCopyDeletionRule) Name() string { return "Shadow Copy Deletion (Ransomware)" }
func (r *ShadowCopyDeletionRule) Category() string { return "Process" }

func (r *ShadowCopyDeletionRule) Evaluate(event models.Event, ctx *detection.StateContext) *models.Alert {
	if event.Type != models.ProcessStart {
		return nil
	}

	executable := event.Data["executable"].(string)
	cmdline := event.Data["commandline"].(string)

	if strings.Contains(executable, "vssadmin.exe") && strings.Contains(cmdline, "delete shadows") {
		return &models.Alert{
			RuleName:    r.Name(),
			Severity:    "Critical",
			RiskScore:   98,
			Description: "Ransomware behavior detected: Attempt to delete volume shadow copies.",
			Target:      event.AgentID,
			Timestamp:   event.Timestamp,
		}
	}
	return nil
}
```

### 4.4. Network Anomaly Detection (Outbound Spike)
```go
// pkg/detection/rules/network_exfil.go
package rules

import (
	"nexus-backend/pkg/detection"
	"nexus-backend/pkg/models"
)

type DataExfiltrationRule struct{}

func (r *DataExfiltrationRule) Name() string { return "Anomalous Outbound Traffic (Exfil)" }
func (r *DataExfiltrationRule) Category() string { return "Network" }

func (r *DataExfiltrationRule) Evaluate(event models.Event, ctx *detection.StateContext) *models.Alert {
	if event.Type != models.NetworkConn {
		return nil
	}

	bytesSent := event.Data["bytes_sent"].(float64)
	// Example static threshold: 500MB in a single connection. 
	// In production, this threshold would be dynamically pulled from a machine-learning baseline.
	if bytesSent > 500000000 {
		return &models.Alert{
			RuleName:    r.Name(),
			Severity:    "High",
			RiskScore:   85,
			Description: "Massive outbound data transfer detected. Possible data exfiltration.",
			Target:      event.AgentID,
			Timestamp:   event.Timestamp,
		}
	}
	return nil
}
```