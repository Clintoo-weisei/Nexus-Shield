function LogicViewer() {
    const sampleCode = `// pkg/detection/rules/auth_bruteforce.go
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

	// Append event to state context (Sliding Window)
	ctx.Window[stateKey] = append(ctx.Window[stateKey], event)

	// Anomaly Scoring: Check if > 5 failures in 60s
	if len(ctx.Window[stateKey]) >= 5 {
		delete(ctx.Window, stateKey) // clear window

		return &models.Alert{
			RuleName:    r.Name(),
			Severity:    "High",
			RiskScore:   75,
			Description: fmt.Sprintf("Brute force on %s from %s", user, ip),
			Target:      event.AgentID,
		}
	}

	return nil
}`;

    return (
        <div className="card col-span-1 h-[500px] flex flex-col bg-[#0d1117]" data-name="LogicViewer" data-file="components/LogicViewer.js">
            <div className="flex justify-between items-center mb-4 border-b border-[var(--border-color)]/50 pb-4">
                <h2 className="text-sm font-bold flex items-center gap-2 text-[var(--text-secondary)]">
                    <div className="icon-file-code text-[var(--accent-cyan)]"></div>
                    Detection Logic Viewer
                </h2>
                <div className="flex gap-2">
                    <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-1 rounded font-mono border border-slate-700">Golang</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto relative rounded bg-[#0d1117] border border-[var(--border-color)]/30 font-mono text-xs leading-relaxed p-4">
                <pre className="text-slate-300 whitespace-pre-wrap">
                    <code>{sampleCode}</code>
                </pre>
            </div>
            <div className="mt-4 pt-4 border-t border-[var(--border-color)]/50">
                <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] mb-2">
                    <div className="icon-info"></div>
                    Rule logic runs via distributed Kafka streams inside the backend core.
                </div>
                <button className="w-full btn-primary justify-center" onClick={() => window.showToast('Logic editor is read-only in this environment.', 'error')}>
                    <div className="icon-pencil"></div>
                    Edit Logic (Disabled)
                </button>
            </div>
        </div>
    );
}