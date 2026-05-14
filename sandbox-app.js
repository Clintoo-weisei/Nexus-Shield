function SandboxPage() {
    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto" data-name="SandboxPage" data-file="sandbox-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase"> Malware Sandbox</h1>
                    <p className="text-[var(--danger)] text-xs uppercase tracking-widest mt-1">Live Execution & Forensic Analysis Lab</p>
                </div>
                <div className="flex gap-2">
                    <button 
                        className="btn-primary border-[var(--danger)]/50 text-[var(--danger)] bg-[var(--danger)]/10 hover:bg-[var(--danger)]/20 hover:shadow-[0_0_15px_var(--danger-glow)]"
                        onClick={() => window.showToast('Malware payload uploaded and isolated in memory sandbox.', 'warning')}
                    >
                        <div className="icon-upload"></div>
                        Upload Payload
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <MalwareAnalysisPanel />
                <AIForensicSummary />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <BehaviorTimeline />
                <ProcessMonitor />
            </div>
        </div>
    );
}

function App() {
  return (
    <SOCProvider>
      <div className="min-h-screen flex overflow-hidden cyber-grid">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
          <TopNav />
          <main className="flex-1 overflow-y-auto">
              <SandboxPage />
          </main>
        </div>
      </div>
    </SOCProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);