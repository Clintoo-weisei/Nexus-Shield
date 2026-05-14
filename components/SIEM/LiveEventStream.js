function LiveEventStream() {
    const { logs } = useSIEM();
    const [paused, setPaused] = React.useState(false);
    const [displayLogs, setDisplayLogs] = React.useState([]);

    React.useEffect(() => {
        if (!paused) {
            setDisplayLogs(logs.slice(0, 100)); // Show latest 100
        }
    }, [logs, paused]);

    const getSeverityColor = (sev) => {
        switch (sev) {
            case 'Critical': return 'text-[var(--danger)] bg-red-500/10 border-red-500/30';
            case 'High': return 'text-[var(--warning)] bg-amber-500/10 border-amber-500/30';
            case 'Medium': return 'text-purple-400 bg-purple-500/10 border-purple-500/30';
            default: return 'text-[var(--text-secondary)] bg-slate-800/50 border-slate-700/50';
        }
    };

    return (
        <div className="card flex-1 flex flex-col min-h-0" data-name="LiveEventStream" data-file="components/SIEM/LiveEventStream.js">
            <div className="flex justify-between items-center mb-4 border-b border-[var(--border-color)]/50 pb-2">
                <h2 className="text-sm font-bold flex items-center gap-2 text-white">
                    <div className="icon-list text-[var(--accent-cyan)]"></div>
                    Raw Telemetry Stream (Firehose)
                </h2>
                <div className="flex items-center gap-2">
                    <button 
                        onClick={() => setPaused(!paused)}
                        className={`text-xs px-3 py-1 rounded font-bold uppercase tracking-wider flex items-center gap-2 transition-colors ${paused ? 'bg-amber-500/20 text-[var(--warning)]' : 'bg-[var(--accent-cyan-10)] text-[var(--accent-cyan)]'}`}
                    >
                        <div className={paused ? "icon-play" : "icon-pause"}></div>
                        {paused ? 'Resume' : 'Pause'}
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-auto pr-2 font-mono text-xs">
                <table className="w-full text-left">
                    <thead className="sticky top-0 bg-[#020617] text-[var(--text-secondary)]">
                        <tr>
                            <th className="py-2 px-2 font-normal">Timestamp</th>
                            <th className="py-2 px-2 font-normal">Host</th>
                            <th className="py-2 px-2 font-normal">Event ID</th>
                            <th className="py-2 px-2 font-normal">Type</th>
                            <th className="py-2 px-2 font-normal">Message</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-color)]/30">
                        {displayLogs.map((log, idx) => (
                            <tr key={log.id + idx} className="hover:bg-slate-800/30 transition-colors group">
                                <td className="py-2 px-2 text-[var(--text-secondary)] whitespace-nowrap">
                                    {new Date(log.timestamp).toISOString().split('T')[1].slice(0, -1)}
                                </td>
                                <td className="py-2 px-2 text-white">{log.host}</td>
                                <td className="py-2 px-2 text-[var(--accent-cyan)]">{log.eventId}</td>
                                <td className="py-2 px-2">
                                    <span className={`px-1.5 py-0.5 rounded border ${getSeverityColor(log.severity)}`}>
                                        {log.type}
                                    </span>
                                </td>
                                <td className="py-2 px-2 text-slate-300 truncate max-w-md" title={log.message}>
                                    {log.message}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}