function AttackChainVisualizer() {
    return (
        <div className="card h-full flex flex-col bg-black/40" data-name="AttackChainVisualizer" data-file="investigation-app.js">
            <h2 className="text-sm font-bold flex items-center gap-2 text-white mb-4 border-b border-[var(--border-color)]/50 pb-2">
                <div className="icon-share-2 text-purple-400"></div>
                Incident Attack Chain Correlation
            </h2>
            
            <div className="flex-1 relative flex flex-col justify-center px-4 cyber-grid opacity-80 rounded-lg">
                <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-slate-700"></div>
                
                <div className="relative z-10 flex gap-4 items-center mb-8">
                    <div className="w-10 h-10 rounded bg-red-500/10 border border-red-500/50 flex items-center justify-center text-red-500">
                        <div className="icon-shield-alert text-xl"></div>
                    </div>
                    <div>
                        <div className="text-xs text-slate-400 font-mono">Initial Access</div>
                        <div className="text-sm text-white font-bold">Brute Force Success (WIN-SRV-04)</div>
                    </div>
                </div>

                <div className="relative z-10 flex gap-4 items-center mb-8">
                    <div className="w-10 h-10 rounded bg-amber-500/10 border border-amber-500/50 flex items-center justify-center text-amber-500">
                        <div className="icon-terminal text-xl"></div>
                    </div>
                    <div>
                        <div className="text-xs text-slate-400 font-mono">Execution</div>
                        <div className="text-sm text-white font-bold">Suspicious PowerShell Download</div>
                    </div>
                </div>

                <div className="relative z-10 flex gap-4 items-center">
                    <div className="w-10 h-10 rounded bg-purple-500/10 border border-purple-500/50 flex items-center justify-center text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                        <div className="icon-cpu text-xl"></div>
                    </div>
                    <div>
                        <div className="text-xs text-purple-400 font-mono font-bold animate-pulse">Active Objective</div>
                        <div className="text-sm text-white font-bold">Credential Dumping (lsass.exe)</div>
                    </div>
                </div>
            </div>
            
            <div className="mt-4">
                <button className="w-full btn-primary justify-center bg-purple-500/10 border-purple-500/50 text-purple-400 hover:bg-purple-500/20">
                    <div className="icon-brain"></div>
                    Generate AI Summary
                </button>
            </div>
        </div>
    );
}

function InvestigationPage() {
    return (
        <div className="p-6 space-y-6 max-w-[1600px] mx-auto h-full flex flex-col" data-name="InvestigationPage" data-file="investigation-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Investigation Workspace</h1>
                    <p className="text-[var(--accent-cyan)] text-xs uppercase tracking-widest mt-1">SIEM Log Explorer & Correlation Analysis</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn-primary border-[var(--warning)]/50 text-[var(--warning)] bg-[var(--warning)]/10">
                        <div className="icon-file-text"></div>
                        Export Evidence
                    </button>
                </div>
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
                <div className="lg:col-span-2 h-full min-h-0">
                    <LogExplorer />
                </div>
                <div className="lg:col-span-1 h-full min-h-0">
                    <AttackChainVisualizer />
                </div>
            </div>
        </div>
    );
}

function App() {
  return (
    <SOCProvider>
      <SIEMProvider>
          <div className="min-h-screen flex overflow-hidden cyber-grid">
          <Sidebar />
          <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
              <TopNav />
              <main className="flex-1 overflow-y-auto">
                  <InvestigationPage />
              </main>
            </div>
          </div>
      </SIEMProvider>
    </SOCProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);