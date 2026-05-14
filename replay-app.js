function ReplayPage() {
    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto h-full flex flex-col" data-name="ReplayPage" data-file="replay-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Cyber Attack Replay Engine</h1>
                    <p className="text-[var(--danger)] text-xs uppercase tracking-widest mt-1">Cinematic Forensics & Timeline Analysis</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn-primary border-[var(--danger)]/50 text-[var(--danger)] bg-[var(--danger)]/10 hover:bg-[var(--danger)]/20 hover:shadow-[0_0_15px_var(--danger-glow)]">
                        <div className="icon-triangle-alert"></div>
                        Generate Threat Report
                    </button>
                </div>
            </div>

            <div className="flex-1 min-h-0">
                <AttackReplayEngine />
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
              <ReplayPage />
          </main>
        </div>
      </div>
    </SOCProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);