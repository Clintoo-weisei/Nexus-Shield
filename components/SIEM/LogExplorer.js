function LogExplorer() {
    const { logs } = useSIEM();
    const [searchTerm, setSearchTerm] = React.useState('');
    const [selectedHost, setSelectedHost] = React.useState('All');
    const [selectedSeverity, setSelectedSeverity] = React.useState('All');

    const filteredLogs = logs.filter(log => {
        const matchesSearch = log.raw.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesHost = selectedHost === 'All' || log.host === selectedHost;
        const matchesSev = selectedSeverity === 'All' || log.severity === selectedSeverity;
        return matchesSearch && matchesHost && matchesSev;
    });

    const uniqueHosts = ['All', ...new Set(logs.map(l => l.host))];

    return (
        <div className="card h-full flex flex-col" data-name="LogExplorer" data-file="components/SIEM/LogExplorer.js">
            <div className="flex flex-col gap-4 mb-4 border-b border-[var(--border-color)]/50 pb-4">
                <div className="flex items-center gap-2">
                    <div className="flex-1 relative">
                        <div className="icon-search absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"></div>
                        <input 
                            type="text" 
                            placeholder="KQL/Lucene Style Query: eventId:4624 AND user:admin" 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-black/50 border border-[var(--border-color)] rounded-lg py-2 pl-10 pr-4 text-sm font-mono text-[var(--accent-cyan)] focus:outline-none focus:border-[var(--accent-cyan-50)]"
                        />
                    </div>
                    <button className="btn-primary" onClick={() => window.showToast('Query Executed', 'success')}>Search</button>
                </div>
                
                <div className="flex gap-4">
                    <select 
                        value={selectedHost} 
                        onChange={(e) => setSelectedHost(e.target.value)}
                        className="bg-slate-800/80 border border-[var(--border-color)] text-xs text-white px-3 py-1.5 rounded outline-none"
                    >
                        {uniqueHosts.map(h => <option key={h} value={h}>{h === 'All' ? 'All Hosts' : h}</option>)}
                    </select>

                    <select 
                        value={selectedSeverity} 
                        onChange={(e) => setSelectedSeverity(e.target.value)}
                        className="bg-slate-800/80 border border-[var(--border-color)] text-xs text-white px-3 py-1.5 rounded outline-none"
                    >
                        <option value="All">All Severities</option>
                        <option value="Critical">Critical</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Info">Info</option>
                    </select>
                </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#020617] rounded-lg border border-[var(--border-color)]/30 p-2 font-mono text-xs">
                {filteredLogs.length > 0 ? filteredLogs.map((log, idx) => (
                    <div key={idx} className="mb-2 p-2 border-b border-slate-800/50 hover:bg-slate-800/30 cursor-pointer group">
                        <div className="flex items-center gap-3 mb-1">
                            <span className="text-slate-500">{new Date(log.timestamp).toISOString()}</span>
                            <span className={`px-1.5 py-0.5 rounded text-[9px] uppercase font-bold ${
                                log.severity === 'Critical' ? 'bg-red-500/20 text-red-500' :
                                log.severity === 'High' ? 'bg-amber-500/20 text-amber-500' :
                                log.severity === 'Medium' ? 'bg-purple-500/20 text-purple-400' :
                                'bg-slate-700/50 text-slate-300'
                            }`}>{log.severity}</span>
                            <span className="text-[var(--accent-cyan)] font-bold">{log.host}</span>
                            <span className="text-blue-400">EventID: {log.eventId}</span>
                        </div>
                        <div className="text-slate-300 pl-[140px] opacity-80 group-hover:opacity-100 transition-opacity whitespace-pre-wrap">
                            {log.raw}
                        </div>
                    </div>
                )) : (
                    <div className="h-full flex items-center justify-center text-slate-500">
                        No events match the current search criteria.
                    </div>
                )}
            </div>
            
            <div className="mt-4 flex justify-between items-center text-xs text-[var(--text-secondary)]">
                <span>Showing {filteredLogs.length} events</span>
                <span className="flex items-center gap-2 text-[var(--success)]">
                    <div className="w-2 h-2 rounded-full bg-[var(--success)] animate-pulse"></div> Live Search Active
                </span>
            </div>
        </div>
    );
}