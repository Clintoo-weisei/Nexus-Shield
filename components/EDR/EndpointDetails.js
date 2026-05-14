function EndpointDetails() {
    const { selectedEndpoint: ep, setSelectedEndpointId } = useEDR();

    if (!ep) {
        return (
            <div className="card h-full flex flex-col items-center justify-center text-[var(--text-secondary)]" data-name="EndpointDetails" data-file="components/EDR/EndpointDetails.js">
                <div className="icon-laptop text-4xl mb-3 opacity-50"></div>
                <p className="text-sm">Select an endpoint from the grid to view deep telemetry.</p>
            </div>
        );
    }

    return (
        <div className="card h-full flex flex-col animate-[fadeIn_0.3s_ease-out]" data-name="EndpointDetails" data-file="components/EDR/EndpointDetails.js">
            <div className="flex justify-between items-start mb-4 border-b border-[var(--border-color)]/50 pb-4">
                <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center border ${ep.risk > 80 ? 'bg-red-500/10 border-[var(--danger)] text-[var(--danger)]' : ep.risk > 40 ? 'bg-amber-500/10 border-[var(--warning)] text-[var(--warning)]' : 'bg-emerald-500/10 border-[var(--success)] text-[var(--success)]'}`}>
                        <div className="icon-server text-2xl"></div>
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-white tracking-wider">{ep.id}</h2>
                        <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] mt-1">
                            <span>{ep.ip}</span>
                            <span>&bull;</span>
                            <span>{ep.os}</span>
                        </div>
                    </div>
                </div>
                <button onClick={() => setSelectedEndpointId(null)} className="text-[var(--text-secondary)] hover:text-white transition-colors">
                    <div className="icon-x"></div>
                </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-black/30 border border-[var(--border-color)] rounded-lg p-3">
                    <span className="text-[10px] uppercase text-[var(--text-secondary)] font-bold tracking-widest block mb-1">CPU Utilization</span>
                    <div className="flex items-center gap-2">
                        <span className="text-lg font-mono text-white">{Math.round(ep.cpu)}%</span>
                        <div className="flex-1 h-1.5 bg-slate-800 rounded-full">
                            <div className="h-full bg-[var(--accent-cyan)] rounded-full transition-all duration-500" style={{ width: `${ep.cpu}%` }}></div>
                        </div>
                    </div>
                </div>
                <div className="bg-black/30 border border-[var(--border-color)] rounded-lg p-3">
                    <span className="text-[10px] uppercase text-[var(--text-secondary)] font-bold tracking-widest block mb-1">Memory Usage</span>
                    <div className="flex items-center gap-2">
                        <span className="text-lg font-mono text-white">{Math.round(ep.mem)}%</span>
                        <div className="flex-1 h-1.5 bg-slate-800 rounded-full">
                            <div className="h-full bg-purple-400 rounded-full transition-all duration-500" style={{ width: `${ep.mem}%` }}></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-4 mb-6">
                <h3 className="text-xs uppercase text-[var(--text-secondary)] font-bold tracking-widest border-b border-[var(--border-color)] pb-2">Active Processes (Top)</h3>
                <div className="space-y-2">
                    {['svchost.exe', 'SecurityHealthService.exe', 'NexusAgent.exe'].map((proc, i) => (
                        <div key={i} className="flex justify-between items-center bg-black/20 p-2 rounded border border-[var(--border-color)]/50">
                            <div className="flex items-center gap-2 text-xs font-mono text-white">
                                <div className="icon-cpu text-[var(--text-secondary)]"></div>
                                {proc}
                            </div>
                            <span className="text-[10px] text-[var(--text-secondary)] font-mono">PID: {Math.floor(Math.random()*8000)+1000}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-auto flex gap-2">
                <button className="flex-1 btn-primary justify-center bg-red-500/10 border-red-500/50 text-[var(--danger)] hover:bg-red-500/20">
                    <div className="icon-shield-alert"></div> Network Isolate
                </button>
                <button className="flex-1 btn-primary justify-center">
                    <div className="icon-terminal"></div> Remote Shell
                </button>
            </div>
        </div>
    );
}