function NodeDetailsSidebar({ node }) {
    if (!node) {
        return (
            <div className="card w-80 h-full flex flex-col items-center justify-center text-[var(--text-secondary)] text-sm" data-name="NodeDetailsSidebar" data-file="components/NodeDetailsSidebar.js">
                <div className="icon-boxes text-4xl mb-4 opacity-50"></div>
                Select a node to view digital twin telemetry.
            </div>
        );
    }

    return (
        <div className="card w-80 h-full flex flex-col animate-[fadeIn_0.3s_ease-out]" data-name="NodeDetailsSidebar" data-file="components/NodeDetailsSidebar.js">
            <div className="flex items-center gap-3 border-b border-[var(--border-color)]/50 pb-4 mb-4">
                <div className={`w-12 h-12 rounded-lg border flex items-center justify-center bg-black/40 ${node.health < 60 ? 'border-[var(--danger)] text-[var(--danger)]' : node.health < 80 ? 'border-[var(--warning)] text-[var(--warning)]' : 'border-[var(--success)] text-[var(--success)]'}`}>
                    <div className={`${node.icon} text-2xl`}></div>
                </div>
                <div>
                    <h2 className="font-bold text-white tracking-wider">{node.label}</h2>
                    <p className="text-xs font-mono text-[var(--text-secondary)]">{node.ip}</p>
                </div>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto pr-2">
                <div>
                    <h3 className="text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-2 font-bold">Node Telemetry</h3>
                    <div className="space-y-3 bg-black/20 p-3 rounded-lg border border-[var(--border-color)]/50">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-[var(--text-secondary)]">Class</span>
                            <span className="text-white font-mono text-xs bg-slate-800 px-2 py-0.5 rounded">{node.type}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-[var(--text-secondary)]">Health</span>
                            <div className="flex items-center gap-2">
                                <div className="w-16 h-1.5 bg-slate-800 rounded-full">
                                    <div className={`h-full rounded-full ${node.health < 60 ? 'bg-[var(--danger)]' : node.health < 80 ? 'bg-[var(--warning)]' : 'bg-[var(--success)]'}`} style={{width: `${node.health}%`}}></div>
                                </div>
                                <span className={`font-mono text-xs ${node.health < 60 ? 'text-[var(--danger)]' : node.health < 80 ? 'text-[var(--warning)]' : 'text-[var(--success)]'}`}>
                                    {Math.round(node.health)}%
                                </span>
                            </div>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-[var(--text-secondary)]">AI Risk Score</span>
                            <span className="text-purple-400 font-mono">{Math.round(node.risk)} / 100</span>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-2 font-bold flex items-center gap-2">
                        <div className="icon-activity text-[var(--accent-cyan)]"></div>
                        Live Metrics
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="bg-black/30 p-2 rounded border border-[var(--border-color)] text-center">
                            <span className="block text-[10px] text-[var(--text-secondary)] uppercase">CPU Load</span>
                            <span className="block text-lg font-mono text-white mt-1">{Math.floor(Math.random() * 40 + 20)}%</span>
                        </div>
                        <div className="bg-black/30 p-2 rounded border border-[var(--border-color)] text-center">
                            <span className="block text-[10px] text-[var(--text-secondary)] uppercase">Memory</span>
                            <span className="block text-lg font-mono text-white mt-1">{Math.floor(Math.random() * 30 + 50)}%</span>
                        </div>
                        <div className="bg-black/30 p-2 rounded border border-[var(--border-color)] text-center col-span-2">
                            <span className="block text-[10px] text-[var(--text-secondary)] uppercase">Net I/O</span>
                            <span className="block text-sm font-mono text-[var(--accent-cyan)] mt-1">{Math.floor(Math.random() * 500 + 100)} MB/s</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-color)]/50">
                <button 
                    className="w-full btn-primary justify-center text-[10px]"
                    onClick={() => window.showToast(`Running deep diagnostics on ${node.label}...`, 'info')}
                >
                    <div className="icon-shield-check"></div>
                    Run Diagnostics
                </button>
            </div>
        </div>
    );
}