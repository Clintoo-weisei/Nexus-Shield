function IncidentsPage() {
    const incidents = [
        { id: 'INC-2026-0042', title: 'Ransomware Outbreak Attempt', severity: 'Critical', status: 'Investigating', assignee: 'Operator 01', time: '10m ago' },
        { id: 'INC-2026-0041', title: 'Suspicious Lateral Movement', severity: 'High', status: 'Open', assignee: 'Unassigned', time: '1h ago' },
        { id: 'INC-2026-0040', title: 'Multiple Failed Logins (VPN)', severity: 'Medium', status: 'Mitigated', assignee: 'Nexus AI', time: '3h ago' },
        { id: 'INC-2026-0039', title: 'Data Exfiltration to 185.x.x.x', severity: 'Critical', status: 'Closed', assignee: 'Operator 02', time: '1d ago' },
    ];

    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto h-full flex flex-col" data-name="IncidentsPage" data-file="incidents-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Active Incidents</h1>
                    <p className="text-[var(--accent-cyan)] text-xs uppercase tracking-widest mt-1">Severity Tracking & Case Management</p>
                </div>
                <button className="btn-primary">
                    <div className="icon-plus"></div>
                    Declare Incident
                </button>
            </div>

            <div className="card flex-1 flex flex-col min-h-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs uppercase bg-black/40 text-[var(--text-secondary)]">
                            <tr>
                                <th className="px-4 py-3">Incident ID</th>
                                <th className="px-4 py-3">Title</th>
                                <th className="px-4 py-3">Severity</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Assignee</th>
                                <th className="px-4 py-3">Created</th>
                                <th className="px-4 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-color)]">
                            {incidents.map(inc => (
                                <tr key={inc.id} className="hover:bg-slate-800/30 transition-colors group">
                                    <td className="px-4 py-3 font-mono text-[var(--accent-cyan)]">{inc.id}</td>
                                    <td className="px-4 py-3 font-bold text-white">{inc.title}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 rounded text-[10px] uppercase font-bold tracking-wider ${
                                            inc.severity === 'Critical' ? 'bg-red-500/20 text-[var(--danger)] border border-red-500/30' :
                                            inc.severity === 'High' ? 'bg-amber-500/20 text-[var(--warning)] border border-amber-500/30' :
                                            'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                        }`}>{inc.severity}</span>
                                    </td>
                                    <td className="px-4 py-3 text-[var(--text-secondary)] font-bold">{inc.status}</td>
                                    <td className="px-4 py-3 text-[var(--text-secondary)]">{inc.assignee}</td>
                                    <td className="px-4 py-3 text-[var(--text-secondary)] text-xs font-mono">{inc.time}</td>
                                    <td className="px-4 py-3 text-right">
                                        <button className="text-[10px] bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded transition-colors uppercase tracking-wider font-semibold border border-slate-600">Review</button>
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
          <main className="flex-1 overflow-y-auto"><IncidentsPage /></main>
        </div>
      </div>
    </SOCProvider>
  );
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);