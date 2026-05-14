function ClusterMap() {
    const { telemetry } = useSOC();
    const clusters = telemetry.nodes || [];

    return (
        <div className="card col-span-2 h-[400px] flex flex-col" data-name="ClusterMap" data-file="components/ClusterMap.js">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                    <div className="icon-network text-[var(--accent-cyan)]"></div>
                    Global Kubernetes Topology
                </h2>
                <div className="flex gap-2">
                    <span className="flex items-center gap-1 text-[10px] text-[var(--text-secondary)] uppercase">
                        <div className="w-2 h-2 rounded-full bg-[var(--success)]"></div> Healthy
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-[var(--text-secondary)] uppercase">
                        <div className="w-2 h-2 rounded-full bg-[var(--warning)]"></div> Degraded
                    </span>
                </div>
            </div>
            
            <div className="flex-1 relative overflow-hidden rounded-lg border border-[var(--border-color)]/30 bg-black/40 p-4">
                <div className="absolute inset-0 cyber-grid opacity-30"></div>
                
                <div className="relative h-full flex flex-col justify-around">
                    {/* Master Control Plane */}
                    <div className="flex justify-center mb-8">
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 rounded-full border-2 border-[var(--accent-cyan)] bg-[var(--accent-cyan-10)] flex items-center justify-center relative z-10 shadow-[0_0_20px_var(--accent-cyan-glow)]">
                                <div className="icon-cpu text-2xl text-[var(--accent-cyan)]"></div>
                            </div>
                            <span className="mt-2 text-xs font-bold text-[var(--accent-cyan)] uppercase tracking-wider">Control Plane</span>
                        </div>
                    </div>
                    
                    {/* Worker Nodes */}
                    <div className="flex justify-around items-end relative">
                        {/* Connecting lines */}
                        <div className="absolute top-[-40px] left-1/2 w-full h-[40px] border-t-2 border-l-2 border-r-2 border-[var(--border-color)]/50 rounded-t-xl -translate-x-1/2" style={{ width: '80%' }}></div>
                        
                        {clusters.map((node, i) => (
                            <div key={i} className="flex flex-col items-center relative group">
                                <div className="absolute -top-10 w-0.5 h-10 bg-gradient-to-b from-[var(--border-color)]/50 to-[var(--accent-cyan)]/30"></div>
                                <div className={`w-12 h-12 rounded-lg border flex items-center justify-center relative z-10 transition-all duration-300 ${
                                    node.status === 'Healthy' 
                                    ? 'border-[var(--success)]/50 bg-[var(--success)]/10' 
                                    : 'border-[var(--warning)] bg-[var(--warning)]/10 shadow-[0_0_15px_var(--warning)]'
                                }`}>
                                    <div className={`icon-server text-lg ${node.status === 'Healthy' ? 'text-[var(--success)]' : 'text-[var(--warning)]'}`}></div>
                                </div>
                                <div className="mt-2 text-center">
                                    <p className="text-[10px] font-bold text-white uppercase">{node.name.split('-').slice(-2).join('-')}</p>
                                    <p className="text-[9px] font-mono text-[var(--text-secondary)] mt-0.5">Load: {node.load}%</p>
                                </div>
                                
                                {/* Data transfer animation */}
                                <div className="absolute top-[-30px] w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_8px_var(--accent-cyan)] animate-[ping_2s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.3}s` }}></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}