function AuditPage() {
    const mockLogs = [
        { id: 'EVT-901', time: '2026-05-09 20:12:05', user: 'Operator 01', action: 'Firewall Rule Update', target: 'DMZ-Gateway', status: 'Success' },
        { id: 'EVT-900', time: '2026-05-09 20:05:12', user: 'Nexus AI', action: 'Autonomous Isolation', target: 'WIN-SRV-04', status: 'Success' },
        { id: 'EVT-899', time: '2026-05-09 19:45:00', user: 'System', action: 'Scheduled Backup', target: 'PostgreSQL-Cluster', status: 'Success' },
        { id: 'EVT-898', time: '2026-05-09 19:30:22', user: 'Admin-Ops', action: 'Failed Auth Attempt', target: 'Master-Control', status: 'Failed' },
        { id: 'EVT-897', time: '2026-05-09 19:15:10', user: 'Nexus AI', action: 'Model Retraining', target: 'Threat-Pipeline', status: 'Success' },
        { id: 'EVT-896', time: '2026-05-09 18:50:05', user: 'Operator 02', action: 'Container Rollback', target: 'Auth-Service-V2', status: 'Success' },
    ];

    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto h-full flex flex-col" data-name="AuditPage" data-file="audit-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">System Audit Logs</h1>
                    <p className="text-[var(--accent-cyan)] text-xs uppercase tracking-widest mt-1">Immutable Immutable Event Trail</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn-primary">
                        <div className="icon-download"></div>
                        Export CSV
                    </button>
                </div>
            </div>

            <div className="card flex-1 min-h-0 flex flex-col">
                <div className="flex-1 overflow-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs uppercase bg-black/40 text-[var(--text-secondary)] sticky top-0">
                            <tr>
                                <th className="px-4 py-3">Event ID</th>
                                <th className="px-4 py-3">Timestamp (UTC)</th>
                                <th className="px-4 py-3">Actor / User</th>
                                <th className="px-4 py-3">Action</th>
                                <th className="px-4 py-3">Target Resource</th>
                                <th className="px-4 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockLogs.map((log, i) => (
                                <tr key={i} className="border-b border-[var(--border-color)] hover:bg-slate-800/30 transition-colors">
                                    <td className="px-4 py-3 font-mono text-[var(--accent-cyan)]">{log.id}</td>
                                    <td className="px-4 py-3 font-mono text-[var(--text-secondary)] text-xs">{log.time}</td>
                                    <td className="px-4 py-3 text-white">{log.user}</td>
                                    <td className="px-4 py-3 text-[var(--text-secondary)]">{log.action}</td>
                                    <td className="px-4 py-3 font-mono text-xs">{log.target}</td>
                                    <td className="px-4 py-3">
                                        <span className={`text-xs font-bold uppercase ${log.status === 'Success' ? 'text-[var(--success)]' : 'text-[var(--danger)]'}`}>
                                            {log.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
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
          <main className="flex-1 overflow-y-auto">
              <AuditPage />
          </main>
        </div>
      </div>
    </SOCProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);