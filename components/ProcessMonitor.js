function ProcessMonitor() {
    const processes = [
        { pid: '8912', name: 'svchost.exe', hash: 'e3b0c442...', state: 'Injected', score: 98, status: 'Terminated' },
        { pid: '4432', name: 'vssadmin.exe', hash: '8a2b5c91...', state: 'Executing', score: 95, status: 'Blocked' },
        { pid: '1102', name: 'wscript.exe', hash: 'f1d3c2a4...', state: 'Suspended', score: 85, status: 'Isolated' },
        { pid: '992', name: 'explorer.exe', hash: 'c9a2d4b1...', state: 'Hooked', score: 65, status: 'Monitoring' },
        { pid: '334', name: 'cmd.exe', hash: 'd41d8cd9...', state: 'Spawned', score: 72, status: 'Blocked' },
    ];

    return (
        <div className="card col-span-1 lg:col-span-2 h-[400px] flex flex-col" data-name="ProcessMonitor" data-file="components/ProcessMonitor.js">
            <div className="flex justify-between items-center mb-4 border-b border-[var(--border-color)]/50 pb-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                    <div className="icon-cpu text-blue-400"></div>
                    Suspicious Process Tree Monitor
                </h2>
                <span className="text-[10px] font-mono bg-blue-500/10 text-blue-400 px-2 py-1 rounded border border-blue-500/30">Hooks Active</span>
            </div>
            
            <div className="overflow-x-auto flex-1">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs uppercase bg-black/40 text-[var(--text-secondary)]">
                        <tr>
                            <th className="px-4 py-3 rounded-tl-lg">PID</th>
                            <th className="px-4 py-3">Process Name</th>
                            <th className="px-4 py-3">State</th>
                            <th className="px-4 py-3">Threat Score</th>
                            <th className="px-4 py-3 rounded-tr-lg">AI Action Taken</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-color)]">
                        {processes.map((proc, i) => (
                            <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                                <td className="px-4 py-3 font-mono text-[var(--text-secondary)]">{proc.pid}</td>
                                <td className="px-4 py-3 font-mono text-white flex items-center gap-2">
                                    <div className="icon-file-code text-[var(--text-secondary)]"></div>
                                    {proc.name}
                                </td>
                                <td className="px-4 py-3">
                                    <span className="text-xs uppercase text-purple-400 font-bold">{proc.state}</span>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <span className={`font-mono text-xs ${proc.score > 80 ? 'text-[var(--danger)]' : 'text-[var(--warning)]'}`}>
                                            {proc.score}%
                                        </span>
                                        <div className="w-12 h-1 bg-slate-800 rounded-full">
                                            <div 
                                                className={`h-full rounded-full ${proc.score > 80 ? 'bg-[var(--danger)]' : 'bg-[var(--warning)]'}`} 
                                                style={{ width: `${proc.score}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded tracking-wider ${
                                        proc.status === 'Terminated' || proc.status === 'Blocked' ? 'bg-red-500/20 text-[var(--danger)] border border-red-500/30' :
                                        proc.status === 'Isolated' ? 'bg-amber-500/20 text-[var(--warning)] border border-amber-500/30' :
                                        'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                    }`}>
                                        {proc.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}