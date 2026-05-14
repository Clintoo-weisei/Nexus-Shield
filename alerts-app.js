function AlertsPage() {
    const { alerts } = useSOC();

    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto h-full flex flex-col" data-name="AlertsPage" data-file="alerts-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Alert Center</h1>
                    <p className="text-[var(--accent-cyan)] text-xs uppercase tracking-widest mt-1">Real-time Alert Notifications & History</p>
                </div>
                <div className="flex gap-2">
                    <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded text-xs font-bold transition-colors">Clear Resolved</button>
                    <button className="btn-primary">
                        <div className="icon-list-filter"></div>
                        Filter Logs
                    </button>
                </div>
            </div>

            <div className="card flex-1 flex flex-col min-h-0">
                <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                    {alerts.map(alert => (
                        <div key={alert.id} className="p-4 rounded-lg border border-[var(--border-color)] bg-black/40 flex flex-col gap-2">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                    <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase ${
                                        alert.severity === 'critical' ? 'bg-red-500/20 text-[var(--danger)] border border-red-500/30' : 
                                        alert.severity === 'warning' ? 'bg-amber-500/20 text-[var(--warning)] border border-amber-500/30' : 
                                        'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                    }`}>{alert.severity || alert.type}</span>
                                    <span className="font-mono text-[var(--accent-cyan)] text-sm">{alert.targetNode || 'Global Scope'}</span>
                                </div>
                                <span className="text-[10px] text-[var(--text-secondary)] font-mono">{new Date(alert.timestamp).toLocaleTimeString()}</span>
                            </div>
                            <p className="text-sm text-[var(--text-primary)] mt-2">{alert.message || `${alert.type} detected`}</p>
                            <div className="flex justify-between items-center mt-2 pt-2 border-t border-[var(--border-color)]/30">
                                <span className={`text-xs font-mono ${alert.resolved ? 'text-[var(--success)]' : 'text-[var(--warning)]'}`}>
                                    Status: {alert.resolved ? 'Resolved' : 'Active'} | AI Response: {alert.aiAction || 'Analyzing...'}
                                </span>
                                <button className="text-[10px] bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded uppercase tracking-wider font-bold">Investigate</button>
                            </div>
                        </div>
                    ))}
                    {alerts.length === 0 && (
                        <div className="text-center text-[var(--text-secondary)] py-10">No active alerts streaming at the moment.</div>
                    )}
                </div>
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
          <main className="flex-1 overflow-y-auto"><AlertsPage /></main>
        </div>
      </div>
    </SOCProvider>
  );
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);